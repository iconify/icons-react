import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cvws_57az.css';
import '../../css/g/g8wkq_xkw.css';
import '../../css/o/o12-1imzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cvws_57az"/><path class="g8wkq_xkw wm-a"/><path class="o12-1imzx"/></g>`,
		"fallback": "withicons:sim-card-duo",
	});
}

export default Component;
