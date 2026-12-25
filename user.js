export async function getUser(db, id) {
  const user = db.find(id);
  if (user === null) {
    throw new Error("User not found");
  }
  return user;
}