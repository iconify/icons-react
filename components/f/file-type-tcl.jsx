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
		"content": `<style>.arb2n6b3w {
  fill: none;
  stroke: var(--svg-color--696969, #696969);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--0-07px, 0.07px);
  d: path("M29.45 15.8a13.46 13.46 0 0 1-13.47 13.46");
}

.ja2gcii4u {
  fill: var(--svg-color--bada55, #bada55);
  d: path("M8.03 26.66a13.46 13.46 0 0 1 7.95-24.32c1.57 0 2.85.28 4.25.77l.21-.03c3.25-.96 5.26-1.1 6.28-1.07c.57.01.83.08.83.08c-1.9.2-7.22 1.41-11.57 5.95c-2.22 2.06-5.21 7.62-6.01 12.3c0 0 1.64-2.87 3.9-5.68c2.03-2.37 4.3-4.74 5.86-5.3c-1.34 1.32-7.9 8.14-11.7 17.3");
}

.os7_65b8w {
  fill: var(--svg-color--696969, #696969);
  d: path("M27.47 8.92a13.3 13.3 0 0 1 1.98 6.88a13.46 13.46 0 0 1-20.1 11.72S7.71 29.9 7.67 30c0-.03 0-.21.04-.33s1.08-3.2 1.35-3.6s1.16-3.14 2.67-3.05s1.69 1.08 1.8 1.38c0 0 .86-1.56-.92-2.49l.94.22c.27.07 1.26.46 2.8-.38s2.74-2.37 3.08-2.86s.43-.6.46-.83c0 0-2.72-.26-2.84-1.02c0 0 1.69.27 2.49.15s1.52-.06 3.1-1.48s3.13-2.74 3.46-4.22c0 0-1.88 1.73-4.32 1.26c0 0 2-.46 2.77-.93s1.66-.85 2.37-2.01z");
}
</style><path class="arb2n6b3w"/><path class="ja2gcii4u"/><path class="os7_65b8w"/>`,
		"fallback": "vscode-icons:file-type-tcl",
	});
}

export default Component;
