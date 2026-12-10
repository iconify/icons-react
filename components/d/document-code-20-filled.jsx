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
		"content": `<style>.k_qe3e_bm {
  fill: currentColor;
  d: path("M7.142 11.02a.5.5 0 0 1 .343.618l-2 7a.5.5 0 0 1-.96-.276l2-7a.5.5 0 0 1 .617-.342M10 6.5A1.5 1.5 0 0 0 11.5 8H16v8.5a1.5 1.5 0 0 1-1.5 1.5H9.003v-.006c.421-.001.84-.177 1.135-.522l1.5-1.75a1.5 1.5 0 0 0 0-1.952l-1.5-1.75l-.105-.112a1.5 1.5 0 0 0-1.532-.326a1.5 1.5 0 0 0-.939-1.475l-.145-.05l-.15-.034a1.5 1.5 0 0 0-1.655.92l-.05.145l-.571 1.996l.005-.088c0-.738-.401-1.382-.996-1.728V3.5A1.5 1.5 0 0 1 5.5 2H10zm-7.38 6.17a.5.5 0 0 1 .76.651l-1.221 1.425l1.22 1.424a.5.5 0 0 1-.758.651l-1.5-1.75a.5.5 0 0 1 0-.651zm6.055-.054a.5.5 0 0 1 .705.054l1.5 1.75a.5.5 0 0 1 0 .651l-1.5 1.75a.5.5 0 0 1-.76-.651l1.222-1.424l-1.221-1.425a.5.5 0 0 1 .054-.705M15.75 7H11.5a.5.5 0 0 1-.5-.5V2.25z");
}
</style><path class="k_qe3e_bm"/>`,
		"fallback": "fluent:document-code-20-filled",
	});
}

export default Component;
