import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jcbc7rpks.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/h/h7bcztycq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jcbc7rpks"/><path class="jcbc7rpks"/><path class="l0v-b4kbr"/><path class="h7bcztycq"/></g>`,
		"fallback": "kineticons:message-plus-duotone",
	});
}

export default Component;
