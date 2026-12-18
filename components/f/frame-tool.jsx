import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhjydmbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zhjydmbjk"/><line x1="3.5" x2="10.5" y1="3.5" y2="3.5"/></g>`,
		"fallback": "nodo:frame-tool",
	});
}

export default Component;
