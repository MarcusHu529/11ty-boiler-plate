
// The export statement makes these settings available to other files in 11ty
module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("styles");
  
  eleventyConfig.addShortcode("user",function(name,twittwerUsername){
    return `<div class="user">
  <div class="user_name">${name}</div>
  <div class="user_twitter">${twittwerUsername}</div>
  </div>`;
  });

eleventyConfig.addShortcode("itemImage", function(src, alt, cssClass = "item-image") {
    // Note: Assumes images are in the /images/ root
    return `<img src="/images/${src}" alt="${alt}" class="${cssClass}">`;
  });

};