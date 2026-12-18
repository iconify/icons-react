import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzt2beb-z.css';
import '../../css/q/qdj0yfbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qzt2beb-z"/><path class="qdj0yfbgl"/></g>`,
		"fallback": "biskit:refresh-left",
	});
}

export default Component;
