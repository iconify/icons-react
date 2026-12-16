import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c15s-ep8c.css';
import '../../css/f/f67kncvlc.css';
import '../../css/r/r_ahr7b9c.css';
import '../../css/i/i5thtfb6q.css';
import '../../css/v/v5he4mb3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c15s-ep8c"/><path class="f67kncvlc wm-a"/><path class="r_ahr7b9c wm-a"/><path class="i5thtfb6q"/><path class="v5he4mb3o wm-a"/></g>`,
		"fallback": "withicons:crutch-duo",
	});
}

export default Component;
