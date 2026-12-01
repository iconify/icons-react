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
		"content": `<style>.k9ql2-boj {
  fill: var(--svg-color--0050b2, #0050b2);
  d: path("m23.92 20.62l1.36 2.07l4.55-6.9l-4.55-6.91l-1.36 2.07l3.18 4.84ZM8.08 10.95L6.72 8.88l-4.56 6.9l4.56 6.91l1.36-2.07L4.9 15.8Zm5-2.07h2.76l-.5 2.76h2.77l.49-2.76h2.76l-.48 2.76h2.76l-.5 2.76H20.4l-.49 2.77h2.76l-.48 2.76H19.4l-.48 2.76h-2.77l.5-2.76h-2.77l-.48 2.76h-2.77l.49-2.76H8.36l.49-2.76h2.76l.49-2.76H9.34l.48-2.77h2.77Zm1.3 8.29h2.76l.49-2.77h-2.77Z");
}
</style><path class="k9ql2-boj"/>`,
		"fallback": "vscode-icons:file-type-freemarker",
	});
}

export default Component;
