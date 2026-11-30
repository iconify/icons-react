import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ia5bao8ri.css';
import '../../css/n/nu2x_gbck.css';
import '../../css/z/zee3856mn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGyck7tc8X" clipPathUnits="userSpaceOnUse"><path class="ia5bao8ri"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="nu2x_gbck"/><g clip-path="url(#SVGyck7tc8X)" transform="translate(-.664 -.664)scale(1.083)"><path class="zee3856mn"/></g></g>`,
		"fallback": "kubai-duotone:flask",
	});
}

export default Component;
