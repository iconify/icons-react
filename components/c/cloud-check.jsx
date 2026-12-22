import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/v43w_gbup.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/u/u0g5kabib.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGKZ9CydZf" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="v43w_gbup"/></mask></defs><g mask="url(#SVGKZ9CydZf)"><path class="bhyyg-iry"/></g><path class="u0g5kabib"/></g>`,
		"fallback": "kubai-duotone:cloud-check",
	});
}

export default Component;
