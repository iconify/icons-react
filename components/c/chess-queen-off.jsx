import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cgpujnbpk.css';
import '../../css/a/a923nvt8m.css';
import '../../css/r/rh4-g_b3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cgpujnbpk"/><path class="a923nvt8m"/><path class="rh4-g_b3e"/></g>`,
		"fallback": "iconaut:chess-queen-off",
	});
}

export default Component;
