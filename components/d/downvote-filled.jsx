import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aa690mkpc.css';
import '../../css/v/vbe-25bfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aa690mkpc"/><path class="vbe-25bfj"/></g>`,
		"fallback": "kineticons:downvote-filled",
	});
}

export default Component;
