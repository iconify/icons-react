import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ej6ji1b0e.css';
import '../../css/d/d91bljbys.css';
import '../../css/y/yij0pkb1b.css';
import '../../css/b/bx7ke8jsg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGzPsRoyxl" clipPathUnits="userSpaceOnUse"><path class="ej6ji1b0e"/></clipPath></defs><path class="d91bljbys"/><g clip-path="url(#SVGzPsRoyxl)"><path class="yij0pkb1b"/></g><path class="bx7ke8jsg"/></g>`,
		"fallback": "kubai-duotone:hot-air-balloon",
	});
}

export default Component;
