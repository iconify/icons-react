import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s5b5n8w3s.css';
import '../../css/f/fbjspijyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s5b5n8w3s"/><path class="fbjspijyn"/><path class="s5b5n8w3s"/></g>`,
		"fallback": "kineticons:whistle-duotone",
	});
}

export default Component;
