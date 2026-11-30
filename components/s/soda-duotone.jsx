import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rrow5zt_s.css';
import '../../css/q/qhi5nvbuk.css';
import '../../css/m/mlhk78k2d.css';
import '../../css/m/mged4pb9p.css';
import '../../css/t/t0ffwzadj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rrow5zt_s"/><path class="qhi5nvbuk"/><path class="mlhk78k2d"/><path class="mged4pb9p"/><path class="t0ffwzadj"/></g>`,
		"fallback": "kineticons:soda-duotone",
	});
}

export default Component;
