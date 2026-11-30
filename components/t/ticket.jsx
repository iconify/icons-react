import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/tcs7x7jrs.css';
import '../../css/f/fi8rmxb2k.css';
import '../../css/q/qmqnp88dr.css';
import '../../css/h/hirsd0ben.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGpzpOudjg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="tcs7x7jrs"/></mask><mask id="SVGtiHedbuY" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fi8rmxb2k"/></mask></defs><g mask="url(#SVGpzpOudjg)"><path class="qmqnp88dr"/></g><g mask="url(#SVGtiHedbuY)"><path class="hirsd0ben"/></g></g>`,
		"fallback": "kubai-duotone:ticket",
	});
}

export default Component;
