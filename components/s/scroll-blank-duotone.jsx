import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kz2x_s09r.css';
import '../../css/y/yhiyh9ahx.css';
import '../../css/v/v7cxl3zwh.css';
import '../../css/e/ehw9fwbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kz2x_s09r"/><path class="yhiyh9ahx"/><path class="v7cxl3zwh"/><path class="ehw9fwbut"/></g>`,
		"fallback": "kineticons:scroll-blank-duotone",
	});
}

export default Component;
