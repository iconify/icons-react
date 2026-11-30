import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p_ms36ruz.css';
import '../../css/r/regba4bah.css';
import '../../css/q/q23l3z2_q.css';
import '../../css/g/gz5r83bxu.css';
import '../../css/r/rib-t4mfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p_ms36ruz"/><path class="regba4bah"/><path class="p_ms36ruz"/><path class="q23l3z2_q"/><path class="gz5r83bxu"/><path class="regba4bah"/><path class="rib-t4mfw"/></g>`,
		"fallback": "kineticons:dumbbell-duotone",
	});
}

export default Component;
