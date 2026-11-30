import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p7r2t9b4c.css';
import '../../css/o/or3nifbeq.css';
import '../../css/r/ra0i435nc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGdlrRQbdh" clipPathUnits="userSpaceOnUse"><path class="p7r2t9b4c"/></clipPath></defs><path class="or3nifbeq"/><g clip-path="url(#SVGdlrRQbdh)"><path class="ra0i435nc"/></g></g>`,
		"fallback": "kubai-duotone:star-half",
	});
}

export default Component;
