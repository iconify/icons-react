import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tqdg0bb8g.css';
import '../../css/x/x-4aotbhf.css';
import '../../css/d/dtxmn883s.css';
import '../../css/p/p90856ghl.css';
import '../../css/r/ranoiac5n.css';
import '../../css/d/dnw73eb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tqdg0bb8g"/><path class="x-4aotbhf"/><path class="dtxmn883s"/><path class="p90856ghl"/><path class="ranoiac5n"/><path class="dnw73eb5q"/></g>`,
		"fallback": "kineticons:chess-king-filled",
	});
}

export default Component;
