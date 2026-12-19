import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pizvazb9t.css';
import '../../css/r/rnqj6wbwz.css';
import '../../css/o/ojbcdkbte.css';
import '../../css/f/fri_i_buu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pizvazb9t"/><path class="rnqj6wbwz"/><path class="ojbcdkbte"/><path class="fri_i_buu"/></g>`,
		"fallback": "fmicon:message-programming",
	});
}

export default Component;
