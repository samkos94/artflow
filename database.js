/**
 * ArtFlow — Couche base de données (SQLite)
 * Fichier stocké dans /data/artflow.db — non servi par Express
 */
const Database = require('better-sqlite3');
const crypto   = require('crypto');
const path     = require('path');
const fs       = require('fs');

// Dossier data/ (non accessible via HTTP)
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const db = new Database(path.join(dataDir, 'artflow.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ── Schéma ──────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName    TEXT    NOT NULL,
    lastName     TEXT    NOT NULL,
    email        TEXT    UNIQUE NOT NULL,
    passwordHash TEXT    NOT NULL,
    type         TEXT    DEFAULT 'client',
    artistName   TEXT,
    origin       TEXT,
    artStyle     TEXT,
    onboarded    INTEGER DEFAULT 0,
    createdAt    TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    userId    INTEGER NOT NULL,
    token     TEXT    UNIQUE NOT NULL,
    createdAt TEXT    DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS preferences (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    userId    INTEGER NOT NULL UNIQUE,
    styles    TEXT,
    ambiance  TEXT,
    room      TEXT,
    budget    TEXT,
    createdAt TEXT    DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT    NOT NULL,
    lastName  TEXT    NOT NULL,
    email     TEXT    NOT NULL,
    phone     TEXT,
    subject   TEXT,
    message   TEXT    NOT NULL,
    read      INTEGER DEFAULT 0,
    createdAt TEXT    DEFAULT (datetime('now'))
  );
`);

// ── Helpers crypto ───────────────────────────────────────────────
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  const attempt = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(
    Buffer.from(hash,    'hex'),
    Buffer.from(attempt, 'hex')
  );
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

function safeUser(u) {
  if (!u) return null;
  const { passwordHash, ...safe } = u;
  return safe;
}

// ── Requêtes préparées ───────────────────────────────────────────
const q = {
  insertUser: db.prepare(`
    INSERT INTO users (firstName, lastName, email, passwordHash, type, artistName, origin, artStyle)
    VALUES (@firstName, @lastName, @email, @passwordHash, @type, @artistName, @origin, @artStyle)
  `),
  byEmail:          db.prepare('SELECT * FROM users WHERE email = ?'),
  byId:             db.prepare('SELECT * FROM users WHERE id = ?'),
  insertSession:    db.prepare('INSERT INTO sessions (userId, token) VALUES (?, ?)'),
  sessionByToken:   db.prepare('SELECT * FROM sessions WHERE token = ?'),
  pruneOldSessions: db.prepare(`
    DELETE FROM sessions WHERE userId = ? AND id NOT IN (
      SELECT id FROM sessions WHERE userId = ? ORDER BY id DESC LIMIT 5
    )
  `),
  upsertPrefs: db.prepare(`
    INSERT INTO preferences (userId, styles, ambiance, room, budget)
    VALUES (@userId, @styles, @ambiance, @room, @budget)
    ON CONFLICT(userId) DO UPDATE SET
      styles   = excluded.styles,
      ambiance = excluded.ambiance,
      room     = excluded.room,
      budget   = excluded.budget,
      createdAt = datetime('now')
  `),
  markOnboarded: db.prepare('UPDATE users SET onboarded = 1 WHERE id = ?'),
  insertContact: db.prepare(`
    INSERT INTO contact_messages (firstName, lastName, email, phone, subject, message)
    VALUES (@firstName, @lastName, @email, @phone, @subject, @message)
  `),
  allMessages: db.prepare(`
    SELECT id, firstName, lastName, email, phone, subject, message, read,
           strftime('%d/%m/%Y à %H:%M', createdAt) AS sentAt
    FROM contact_messages ORDER BY id DESC
  `),
  markRead: db.prepare('UPDATE contact_messages SET read = 1 WHERE id = ?'),
};

// ── API publique ─────────────────────────────────────────────────

/**
 * Crée un nouveau compte. Lance une erreur 'EMAIL_TAKEN' si l'email existe déjà.
 * @returns {{ token: string, user: object }}
 */
function registerUser(data) {
  if (q.byEmail.get(data.email)) throw new Error('EMAIL_TAKEN');

  const info = q.insertUser.run({
    firstName:    data.firstName,
    lastName:     data.lastName,
    email:        data.email.toLowerCase().trim(),
    passwordHash: hashPassword(data.password),
    type:         data.type       || 'client',
    artistName:   data.artistName || null,
    origin:       data.origin     || null,
    artStyle:     data.artStyle   || null,
  });

  const token = generateToken();
  q.insertSession.run(info.lastInsertRowid, token);

  return { token, user: safeUser(q.byId.get(info.lastInsertRowid)) };
}

/**
 * Connecte un utilisateur existant.
 * @returns {{ token: string, user: object }}
 */
function loginUser(email, password) {
  const user = q.byEmail.get(email.toLowerCase().trim());
  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const token = generateToken();
  q.insertSession.run(user.id, token);
  q.pruneOldSessions.run(user.id, user.id);

  return { token, user: safeUser(q.byId.get(user.id)) };
}

/**
 * Retrouve un utilisateur depuis son token de session.
 */
function getUserFromToken(token) {
  const session = q.sessionByToken.get(token);
  if (!session) return null;
  return safeUser(q.byId.get(session.userId));
}

/**
 * Sauvegarde les préférences d'onboarding d'un utilisateur.
 */
function savePreferences(userId, prefs) {
  q.upsertPrefs.run({
    userId,
    styles:   JSON.stringify(prefs.styles   || []),
    ambiance: prefs.ambiance || null,
    room:     prefs.room     || null,
    budget:   prefs.budget   || null,
  });
  q.markOnboarded.run(userId);
}

function saveContactMessage(data) {
  const info = q.insertContact.run({
    firstName: data.firstName.trim(),
    lastName:  data.lastName.trim(),
    email:     data.email.toLowerCase().trim(),
    phone:     data.phone   || null,
    subject:   data.subject || null,
    message:   data.message.trim(),
  });
  return info.lastInsertRowid;
}

function getContactMessages() {
  return q.allMessages.all();
}

function markMessageRead(id) {
  q.markRead.run(id);
}

module.exports = { registerUser, loginUser, getUserFromToken, savePreferences, saveContactMessage, getContactMessages, markMessageRead };
