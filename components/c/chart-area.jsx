import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/oxnw7ubgl.css';
import '../../css/v/v5am_uk-q.css';
import '../../css/m/mrq486lwf.css';
import '../../css/y/ylk47ybnu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGW1FWidgK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="oxnw7ubgl"/></mask><mask id="SVGosW5IbGj" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="v5am_uk-q"/></mask></defs><g mask="url(#SVGosW5IbGj)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGW1FWidgK)"><path class="mrq486lwf"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ylk47ybnu"/></g>`,
		"fallback": "kubai-duotone:chart-area",
	});
}

export default Component;
