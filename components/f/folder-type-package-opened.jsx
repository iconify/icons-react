import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.at5zy1sxo {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("M8.8 24.75h7.62v2.93H8.8z");
}

.ba9x57bhy {
  fill: var(--svg-color--efc75e, #efc75e);
  d: path("M16.77 8.9h3.5l1.18 5.18H15.6z");
}

.fdjd1abkw {
  fill: var(--svg-color--e7bf55, #e7bf55);
  d: path("M7.14 14.07q.37.02.73.01h7.72v5.48l.2.01h5.65l.01-5.49h8.45V29.9H7.14z");
}

.iikcxkbgm {
  fill: var(--svg-color--dbb551, #dbb551);
  d: path("M15.59 14.09h5.86v5.48H15.6z");
}

.kwppfzbgq {
  fill: var(--svg-color--ddc07a, #ddc07a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.oi1bcfbzf {
  fill: var(--svg-color--f2e6c9, #f2e6c9);
  d: path("M11.7 8.9h5.07l-1.18 5.18H7.14zm8.58-.01h5.05q2.3 2.58 4.57 5.17l-2.93.01h-5.52c-.38-1.73-.8-3.45-1.17-5.18");
}

.wnvjqwlzm {
  fill: var(--svg-color--ddc07a, #ddc07a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wnvjqwlzm"/><path class="kwppfzbgq"/><path class="oi1bcfbzf"/><path class="ba9x57bhy"/><path class="fdjd1abkw"/><path class="iikcxkbgm"/><path class="at5zy1sxo"/>`,
		"fallback": "vscode-icons:folder-type-package-opened",
	});
}

export default Component;
