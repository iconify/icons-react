import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rzit24bqd.css';
import '../../css/o/o5kh9ur_z.css';
import '../../css/w/w1of81sko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rzit24bqd"/><path class="o5kh9ur_z"/><path class="w1of81sko"/></g>`,
		"fallback": "kubai-line:hard-drive",
	});
}

export default Component;
