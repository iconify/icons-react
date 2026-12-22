import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hlwh68e-a {
  d: path("M17 2a1 1 0 0 1 .868 1.496L14.723 9H18a1.002 1.002 0 0 1 .707 1.707l-11 11a1 1 0 0 1-1.683-.924L7.753 13H6a1 1 0 0 1-.914-1.406l4-9C9.247 2.233 9.605 2 10 2Zm-6.35 2l-3.111 7H9a1.002 1.002 0 0 1 .976 1.217l-1.255 5.648L15.586 11H13a1 1 0 0 1-.868-1.496L15.277 4Z");
}

.mhm7h5bor {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 2a1 1 0 0 1 .868 1.496L14.723 9H18a1.002 1.002 0 0 1 .707 1.707l-11 11a1 1 0 0 1-1.683-.924L7.753 13H6a1 1 0 0 1-.914-1.406l4-9C9.247 2.233 9.605 2 10 2Z");
}
</style><g class="cuyn6tgcc"><path class="mhm7h5bor"/><path class="hlwh68e-a"/></g>`,
		"fallback": "coolicons:zap-alt-bulk-sharp",
	});
}

export default Component;
