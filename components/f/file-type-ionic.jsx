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
		"content": `<style>.dib-brbfj {
  cx: 16.02px;
  cy: 15.92px;
  r: 5.72px;
}

.l3ud_jeig {
  d: path("M27.69 6.22a1.96 1.96 0 0 0-3.25-1.48a14.01 14.01 0 1 0 2.77 2.77a2 2 0 0 0 .48-1.29M16.02 29.45a13.53 13.53 0 1 1 8.1-24.36a1.96 1.96 0 0 0 2.74 2.74a13.52 13.52 0 0 1-10.84 21.62");
}

.thpy47d_f {
  fill: var(--svg-color--4e8ef7, #4e8ef7);
}
</style><g transform="translate(.15 .28)scale(.98666)" class="thpy47d_f"><circle class="dib-brbfj"/><path class="l3ud_jeig"/></g>`,
		"fallback": "vscode-icons:file-type-ionic",
	});
}

export default Component;
