import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cbz8t3b5q.css';
import '../../css/p/p_ms36ruz.css';
import '../../css/k/kyk185-xi.css';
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
		"content": `<g class="dt0cm9dhy"><path class="cbz8t3b5q"/><path class="p_ms36ruz"/><path class="kyk185-xi"/><path class="regba4bah"/><path class="q23l3z2_q"/><path class="gz5r83bxu"/><path class="rib-t4mfw"/></g>`,
		"fallback": "kineticons:dumbbell-filled",
	});
}

export default Component;
