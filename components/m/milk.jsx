import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/oggu8zb_o.css';
import '../../css/e/ewzb_rlge.css';
import '../../css/n/n7qm_3bqr.css';
import '../../css/h/h3-g3rtga.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGgsXMydnq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="oggu8zb_o"/></mask></defs><g mask="url(#SVGgsXMydnq)"><path class="ewzb_rlge"/></g><path class="n7qm_3bqr"/><path class="h3-g3rtga"/></g>`,
		"fallback": "kubai-duotone:milk",
	});
}

export default Component;
