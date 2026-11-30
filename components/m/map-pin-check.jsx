import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/blnl5xb2j.css';
import '../../css/c/cqased8bp.css';
import '../../css/d/dgtxxxb5p.css';
import '../../css/w/wb0mq_b2q.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG9AQSYctm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="blnl5xb2j"/></mask></defs><g mask="url(#SVG9AQSYctm)"><path class="cqased8bp"/></g><path class="dgtxxxb5p"/><path class="wb0mq_b2q"/></g>`,
		"fallback": "kubai-duotone:map-pin-check",
	});
}

export default Component;
