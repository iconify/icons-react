import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h8b-kxbfw.css';
import '../../css/n/nef8fbb4i.css';
import '../../css/q/qd1bvo_9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h8b-kxbfw"/><path class="nef8fbb4i"/><path class="qd1bvo_9m"/></g>`,
		"fallback": "fmicon:search-favorite-outline",
	});
}

export default Component;
