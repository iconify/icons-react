import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zb4j08ljp.css';
import '../../css/m/m0hm6ki6x.css';
import '../../css/s/s66x2ubmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zb4j08ljp"/><path class="m0hm6ki6x"/><path class="s66x2ubmk"/></g>`,
		"fallback": "kineticons:drumstick-filled",
	});
}

export default Component;
