import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/o/oc4z-4bpp.css';
import '../../css/t/t6_83ab0d.css';
import '../../css/o/o1pkmbzgc.css';
import '../../css/u/uo_t3hg_y.css';
import '../../css/a/ah22z-bzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="oc4z-4bpp"/><path class="t6_83ab0d"/><path class="o1pkmbzgc"/><path class="uo_t3hg_y"/><path class="ah22z-bzy"/><path class="qkyfnnbsc"/></g>`,
		"fallback": "kineticons:server-nas-duotone",
	});
}

export default Component;
