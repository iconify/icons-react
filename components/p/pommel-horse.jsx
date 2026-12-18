import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrkscjb3r.css';
import '../../css/z/zkiohbbxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mrkscjb3r"/><path class="zkiohbbxw"/></g>`,
		"fallback": "nodo:pommel-horse",
	});
}

export default Component;
