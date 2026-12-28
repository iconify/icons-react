import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/ro9j9q2hw.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/e/e_t7jgblb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGANAHVbjZ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ro9j9q2hw"/></mask></defs><g mask="url(#SVGANAHVbjZ)"><path class="bhyyg-iry"/></g><path class="e_t7jgblb"/></g>`,
		"fallback": "kubai-duotone:cloud-upload",
	});
}

export default Component;
