import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sdr78ccbi.css';
import '../../css/y/yibe47byp.css';
import '../../css/w/w9s-ff7az.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGwqRBOcAZ" clipPathUnits="userSpaceOnUse"><path class="sdr78ccbi"/></clipPath></defs><path class="yibe47byp"/><g clip-path="url(#SVGwqRBOcAZ)"><path class="w9s-ff7az"/></g></g>`,
		"fallback": "kubai-duotone:zap",
	});
}

export default Component;
