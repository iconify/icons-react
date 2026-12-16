import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pfnamaber.css';
import '../../css/l/lscw69mrc.css';
import '../../css/v/vo7jxbceg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="pfnamaber wm-k"/><path class="lscw69mrc"/><path class="vo7jxbceg wm-s"/></g>`,
		"fallback": "withicons-bauhaus:watermelon",
	});
}

export default Component;
