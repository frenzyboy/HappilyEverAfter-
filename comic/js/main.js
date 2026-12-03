/* Entry point: draw the comic, then upgrade the characters with the avatar library. */
{
  const book = new ComicBook(STORY, document.getElementById('comic'));
  book.render();
  new AvatarLibrary().upgrade(document);
}
