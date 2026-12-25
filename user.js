export async function getUser(db, id) {
  const user = await db.find(id);
  if (user === null) {
    throw new Error("User not found");
  }
  return user;
}