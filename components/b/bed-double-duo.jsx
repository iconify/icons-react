import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fo73f6bny.css';
import '../../css/q/q2o9d176l.css';
import '../../css/l/lvk83nb7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fo73f6bny"/><path class="q2o9d176l wm-a"/><path class="lvk83nb7b"/></g>`,
		"fallback": "withicons:bed-double-duo",
	});
}

export default Component;
