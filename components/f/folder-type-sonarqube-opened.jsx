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
		"content": `<style>.b38758b_y {
  d: path("M26.07 20.64a.64.64 0 0 1-.64-.64c0-3-2.43-5.43-5.43-5.43a.65.65 0 1 1 0-1.3A6.74 6.74 0 0 1 26.72 20c0 .36-.28.64-.64.64M20 26.72A6.74 6.74 0 0 1 13.28 20a.64.64 0 1 1 1.28 0c0 3 2.45 5.43 5.44 5.43a.65.65 0 1 1 0 1.3");
}

.i-vsz1bav {
  fill: var(--svg-color--126ed3, #126ed3);
}

.iql9k6bst {
  fill: var(--svg-color--aac5e3, #aac5e3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.ir3jg2btw {
  fill: var(--svg-color--aac5e3, #aac5e3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.kukqedbdu {
  d: path("M29.36 20.64a.64.64 0 0 1-.65-.64A8.7 8.7 0 0 0 20 11.3a.65.65 0 1 1 0-1.3c5.51 0 10 4.49 10 10c0 .36-.29.64-.64.64M20 30c-5.51 0-10-4.49-10-10a.65.65 0 1 1 1.3 0a8.7 8.7 0 0 0 8.7 8.7a.65.65 0 1 1 0 1.3m2.8-9.36a.64.64 0 0 1-.64-.64A2.16 2.16 0 0 0 20 17.84a.65.65 0 1 1 0-1.29A3.46 3.46 0 0 1 23.45 20c0 .36-.29.64-.64.64M20 23.45A3.46 3.46 0 0 1 16.55 20a.64.64 0 1 1 1.29 0A2.16 2.16 0 0 0 20 22.16a.65.65 0 1 1 0 1.29");
}
</style><path class="iql9k6bst"/><path class="ir3jg2btw"/><g class="i-vsz1bav"><path class="kukqedbdu"/><path class="b38758b_y"/></g>`,
		"fallback": "vscode-icons:folder-type-sonarqube-opened",
	});
}

export default Component;
