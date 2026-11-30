import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v__5rbcsb.css';
import '../../css/h/h7bcztycq.css';
import '../../css/l/l0v-b4kbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v__5rbcsb"/><path class="h7bcztycq"/><path class="v__5rbcsb"/><path class="l0v-b4kbr"/></g>`,
		"fallback": "kineticons:diamond-plus-duotone",
	});
}

export default Component;
