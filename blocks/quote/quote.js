export default function decorate(block) {
  // Get the quote content and author from the block structure
  const rows = [...block.children];
  
  // Create quote structure
  const blockquote = document.createElement('blockquote');
  const quoteText = document.createElement('p');
  quoteText.className = 'quote-text';
  
  // First row is the quote text
  if (rows[0]) {
    quoteText.innerHTML = rows[0].textContent;
    blockquote.append(quoteText);
  }
  
  // Second row (if exists) is the author/citation
  if (rows[1]) {
    const cite = document.createElement('cite');
    cite.className = 'quote-author';
    cite.textContent = rows[1].textContent;
    blockquote.append(cite);
  }
  
  // Replace block content with styled blockquote
  block.textContent = '';
  block.append(blockquote);
}

