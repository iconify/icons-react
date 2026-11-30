import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k85y35-5q.css';
import '../../css/d/dc3o8mbeg.css';
import '../../css/u/u9wq4pbqz.css';
import '../../css/t/t9b6xhf-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k85y35-5q"/><path class="dc3o8mbeg"/><path class="u9wq4pbqz"/><path class="t9b6xhf-d"/></g>`,
		"fallback": "kineticons:quote-filled",
	});
}

export default Component;
