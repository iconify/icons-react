import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1kiqvb0r.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/l/l3n28mw1o.css';
import '../../css/o/oth6t9bia.css';
import '../../css/q/qvytntb8g.css';
import '../../css/g/gdpe5j8yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j1kiqvb0r"/><path class="ax0y5yb0y"/><path class="l3n28mw1o"/><path class="ax0y5yb0y"/><path class="oth6t9bia"/><path class="qvytntb8g"/><path class="gdpe5j8yx"/><path class="l3n28mw1o"/></g>`,
		"fallback": "kineticons:chess-pawn-duotone",
	});
}

export default Component;
