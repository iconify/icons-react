import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/u/ujz_t79no.css';
import '../../css/y/yi60hab9e.css';
import '../../css/e/e9crp2bbt.css';
import '../../css/d/d4lvrwbag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="ujz_t79no"/><path class="yi60hab9e"/><path class="e9crp2bbt"/><path class="d4lvrwbag"/></g>`,
		"fallback": "kubai-line:heatmap",
	});
}

export default Component;
