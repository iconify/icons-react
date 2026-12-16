import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvnq-4bzg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aw4yrvbvo.css';
import '../../css/i/iyuyisvdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvnq-4bzg secondary"/><g class="dt0cm9dhy primary"><path class="aw4yrvbvo"/><path class="iyuyisvdv"/></g>`,
		"fallback": "iconaut:conjunction-duo",
	});
}

export default Component;
