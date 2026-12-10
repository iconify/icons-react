import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.rvrrakffm {
  fill: currentColor;
  d: path("M7.142 11.02a.5.5 0 0 1 .343.618l-2 7a.5.5 0 0 1-.96-.276l2-7a.5.5 0 0 1 .617-.342M10.586 2a1.5 1.5 0 0 1 1.06.44l3.914 3.914a1.5 1.5 0 0 1 .44 1.06V16a2 2 0 0 1-2 2H9.039v-.007a1.5 1.5 0 0 0 1.1-.521l.404-.472H14a1 1 0 0 0 1-1V8h-3.5A1.5 1.5 0 0 1 10 6.5V3H6a1 1 0 0 0-1 1v8.564a2.05 2.05 0 0 0-1-1.355V4a2 2 0 0 1 2-2zM2.62 12.67a.5.5 0 0 1 .759.651l-1.221 1.425l1.22 1.424a.5.5 0 0 1-.758.651l-1.5-1.75a.5.5 0 0 1 0-.651zm6.054-.054a.5.5 0 0 1 .705.054l1.5 1.75a.5.5 0 0 1 0 .651l-1.5 1.75a.5.5 0 0 1-.76-.651l1.222-1.424l-1.221-1.425a.5.5 0 0 1 .054-.705M11 6.5a.5.5 0 0 0 .5.5h3.293L11 3.207z");
}
</style><path class="rvrrakffm"/>`,
		"fallback": "fluent:document-code-20-regular",
	});
}

export default Component;
