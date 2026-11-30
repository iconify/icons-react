import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kfvp9eozk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kfvp9eozk"/><path class="kfvp9eozk"/></g>`,
		"fallback": "kineticons:beekeeper-studio-logo-duotone",
	});
}

export default Component;
