import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hokitthxg.css';
import '../../css/u/uvr7w96sn.css';
import '../../css/s/saycj3wxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hokitthxg"/><path class="uvr7w96sn"/><path class="saycj3wxh"/></g>`,
		"fallback": "kineticons:origami",
	});
}

export default Component;
