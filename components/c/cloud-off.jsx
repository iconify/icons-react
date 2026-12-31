import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/ghfcsdb-x.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/d/dktzdwn9u.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGDDJOfiPm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ghfcsdb-x"/></mask></defs><g mask="url(#SVGDDJOfiPm)"><path class="bhyyg-iry"/></g><path class="dktzdwn9u"/></g>`,
		"fallback": "kubai-duotone:cloud-off",
	});
}

export default Component;
