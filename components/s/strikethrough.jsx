import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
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
		"content": `<g class="dt0cm9dhy"><path class="amazjdfhw"/><path class="jt5x1n12w"/><path class="xzs7s1bdu"/></g>`,
		"fallback": "kineticons:strikethrough",
	});
}

export default Component;
