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
		"content": `<style>.i0nk8571g {
  fill: var(--svg-color--55bfa0, #55bfa0);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.ljr4tbskp {
  fill: var(--svg-color--2dcc9f, #2dcc9f);
  d: path("M29.9 14.68V29.9h-21V14.68z");
}

.lt_wgl6kh {
  fill: var(--svg-color--fff, #fff);
  d: path("M25.57 16.7a1.65 1.65 0 1 0 .85.47a1.7 1.7 0 0 0-.85-.47m-4.59 8.67l-4.08-5.68l-6.06 8.42H19zm2.95-3.08l-4.19 5.83h8.38z");
}
</style><path class="i0nk8571g"/><path class="ljr4tbskp"/><path class="lt_wgl6kh"/>`,
		"fallback": "vscode-icons:folder-type-images",
	});
}

export default Component;
