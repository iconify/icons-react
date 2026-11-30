import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o9moeitdv.css';
import '../../css/o/orgorbokn.css';
import '../../css/w/wr4df5bvj.css';
import '../../css/d/dye27co5y.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG08YUzcYd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o9moeitdv"/></mask><mask id="SVGOUuV3dvH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="orgorbokn"/></mask></defs><g mask="url(#SVGOUuV3dvH)"><g mask="url(#SVG08YUzcYd)"><path class="wr4df5bvj"/></g></g><path class="dye27co5y"/></g>`,
		"fallback": "kubai-duotone:salad",
	});
}

export default Component;
