import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ijqkzvb2r.css';
import '../../css/l/ld8vtobhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ijqkzvb2r"/><path class="ld8vtobhm"/></g>`,
		"fallback": "kubai-line:question-mark",
	});
}

export default Component;
