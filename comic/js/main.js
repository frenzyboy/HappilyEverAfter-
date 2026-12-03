/* Entry point: draw the comic, then upgrade the characters with an avatar library.
   Swap the style here (new AvataaarsStyle() for the previous look). */
{
  const style = new OpenPeepsStyle();
  const book = new ComicBook(STORY, document.getElementById('comic'), { credit: style.credit });
  book.render();
  new AvatarLibrary(style).upgrade(document);
}
