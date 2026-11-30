import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gzt5iwbcw.css';
import '../../css/g/g-ldlrs2e.css';
import '../../css/q/qhi5nvbuk.css';
import '../../css/m/mlhk78k2d.css';
import '../../css/t/t0ffwzadj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBx1uRbhf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gzt5iwbcw"/></mask><g mask="url(#SVGBx1uRbhf)"><path class="g-ldlrs2e"/></g><path class="qhi5nvbuk"/><path class="mlhk78k2d"/><path class="t0ffwzadj"/></g>`,
		"fallback": "kineticons:soda-filled",
	});
}

export default Component;
