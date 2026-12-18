import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j3_q3_b2q.css';
import '../../css/c/c3l7j4b7j.css';
import '../../css/t/td1bqwb_t.css';
import '../../css/b/bde3wcb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j3_q3_b2q"/><path class="c3l7j4b7j"/><path class="td1bqwb_t"/><path class="bde3wcb6n"/></g>`,
		"fallback": "kubai-line:owl",
	});
}

export default Component;
