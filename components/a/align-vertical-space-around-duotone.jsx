import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/j_tq7ihva.css';
import '../../css/k/kd3xb_bfg.css';
import '../../css/r/rehtr8bfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="j_tq7ihva"/><path class="kd3xb_bfg"/><path class="rehtr8bfx"/></g>`,
		"fallback": "kineticons:align-vertical-space-around-duotone",
	});
}

export default Component;
