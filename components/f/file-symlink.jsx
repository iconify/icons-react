import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k7kdyg2xe.css';
import '../../css/w/wbq1y2cij.css';
import '../../css/j/j05a89b5v.css';
import '../../css/f/fvciaqbmk.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k7kdyg2xe wm-k"/><path class="wbq1y2cij wm-shine"/><path class="j05a89b5v wm-shine"/><path class="fvciaqbmk wm-shine"/><path class="u7l_q6bhh wm-shine"/></g>`,
		"fallback": "withicons-lunar:file-symlink",
	});
}

export default Component;
