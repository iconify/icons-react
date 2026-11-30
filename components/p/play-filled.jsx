import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/okv7c8vrl.css';
import '../../css/k/kfz8p6w7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="okv7c8vrl"/><path class="kfz8p6w7c"/></g>`,
		"fallback": "kineticons:play-filled",
	});
}

export default Component;
