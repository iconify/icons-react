import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cc8qssx8x.css';
import '../../css/d/dhgs0hb-l.css';
import '../../css/j/jpxcm5bqq.css';
import '../../css/r/r-ma-qb4v.css';
import '../../css/g/gj4jt5agl.css';
import '../../css/r/rqt1yfhql.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGAtLQ3bdK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cc8qssx8x"/></mask><mask id="SVG9roSvhJp" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dhgs0hb-l"/><path class="jpxcm5bqq"/></mask><mask id="SVG8xMUIdnG" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><g mask="url(#SVG9roSvhJp)"><path class="r-ma-qb4v"/></g></mask></defs><g mask="url(#SVG8xMUIdnG)"><g mask="url(#SVGAtLQ3bdK)"><path class="gj4jt5agl"/></g></g><g mask="url(#SVG9roSvhJp)"><path class="rqt1yfhql"/></g></g>`,
		"fallback": "kubai-duotone:tickets",
	});
}

export default Component;
