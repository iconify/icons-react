import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1lgwxxde.css';
import '../../css/f/f9kzq3bsb.css';
import '../../css/p/pmmmw7lvu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGTTCb4cZR" clipPathUnits="userSpaceOnUse"><path class="e1lgwxxde"/></clipPath></defs><path class="f9kzq3bsb"/><g clip-path="url(#SVGTTCb4cZR)"><path class="pmmmw7lvu"/></g></g>`,
		"fallback": "kubai-duotone:glass-water",
	});
}

export default Component;
