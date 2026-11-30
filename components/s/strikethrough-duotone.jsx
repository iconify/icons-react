import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q0-g97byr.css';
import '../../css/o/o8_c6ltfu.css';
import '../../css/o/o4lo7bblt.css';
import '../../css/a/amazjdfhw.css';
import '../../css/j/jt5x1n12w.css';
import '../../css/x/xzs7s1bdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q0-g97byr"/><path class="o8_c6ltfu"/><path class="o4lo7bblt"/><path class="amazjdfhw"/><path class="jt5x1n12w"/><path class="xzs7s1bdu"/></g>`,
		"fallback": "kineticons:strikethrough-duotone",
	});
}

export default Component;
