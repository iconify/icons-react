import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/mpqoogb3h.css';
import '../../css/f/fsl14_iry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="mpqoogb3h"/><path class="fsl14_iry"/></g>`,
		"fallback": "fmicon:messenger-broken",
	});
}

export default Component;
