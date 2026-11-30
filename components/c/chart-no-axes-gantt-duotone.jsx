import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j52gzibre.css';
import '../../css/g/gw3c8-qze.css';
import '../../css/f/f2gmbjo6e.css';
import '../../css/s/s994z3b0d.css';
import '../../css/y/yw-dgs_nk.css';
import '../../css/v/vk8fbtbvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j52gzibre"/><path class="gw3c8-qze"/><path class="f2gmbjo6e"/><path class="s994z3b0d"/><path class="yw-dgs_nk"/><path class="vk8fbtbvl"/></g>`,
		"fallback": "kineticons:chart-no-axes-gantt-duotone",
	});
}

export default Component;
