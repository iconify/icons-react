import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/m/ml6yhe2_o.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/m/myd7-kbrw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGJ3Ovgd3f" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ml6yhe2_o"/></mask></defs><g mask="url(#SVGJ3Ovgd3f)"><path class="bhyyg-iry"/></g><path class="myd7-kbrw"/></g>`,
		"fallback": "kubai-duotone:cloud-download",
	});
}

export default Component;
