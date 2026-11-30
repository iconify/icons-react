import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0d5bkdfm.css';
import '../../css/q/qo6t2np7w.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/g/gwiqotb6i.css';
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
		"content": `<g class="dt0cm9dhy"><path class="y0d5bkdfm"/><path class="qo6t2np7w"/><path class="ax0y5yb0y"/><path class="gwiqotb6i"/><path class="l3n28mw1o"/><path class="oth6t9bia"/><path class="qvytntb8g"/><path class="gdpe5j8yx"/></g>`,
		"fallback": "kineticons:chess-pawn-filled",
	});
}

export default Component;
