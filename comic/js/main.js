/* Entry point: draw the comic, then upgrade the characters with an avatar library.
   Swap the style here: AdventurerStyle (current), OpenPeepsStyle, AvataaarsStyle. */
{
  const style = new AdventurerStyle();
  const book = new ComicBook(STORY, document.getElementById('comic'), { credit: style.credit });
  book.render();
  new AvatarLibrary(style).upgrade(document);
}
