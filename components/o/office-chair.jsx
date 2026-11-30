import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gspchdbyi.css';
import '../../css/b/by9q1pb4h.css';
import '../../css/w/w6gpm6nmm.css';
import '../../css/h/h3p967vjg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGUGxDtbkA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gspchdbyi"/></mask></defs><g mask="url(#SVGUGxDtbkA)"><path class="by9q1pb4h"/></g><path class="w6gpm6nmm"/><path class="h3p967vjg"/></g>`,
		"fallback": "kubai-duotone:office-chair",
	});
}

export default Component;
