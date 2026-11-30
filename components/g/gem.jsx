import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mxt8rknrf.css';
import '../../css/g/gea2ll9rf.css';
import '../../css/k/kmt8e4bwo.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGmVXxRbMa" clipPathUnits="userSpaceOnUse"><path class="mxt8rknrf"/></clipPath></defs><path class="gea2ll9rf"/><g clip-path="url(#SVGmVXxRbMa)"><path class="kmt8e4bwo"/></g></g>`,
		"fallback": "kubai-duotone:gem",
	});
}

export default Component;
