import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yt2mhebvy.css';
import '../../css/y/ybvb22b0n.css';
import '../../css/l/l2u220sxm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG1EQB8bhq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yt2mhebvy"/></mask></defs><g mask="url(#SVG1EQB8bhq)" transform="translate(-.664 -.664)scale(1.083)"><path class="ybvb22b0n"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="l2u220sxm"/></g>`,
		"fallback": "kubai-duotone:paintbrush",
	});
}

export default Component;
