import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/f/fcm6w0lib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><path class="fcm6w0lib"/></g>`,
		"fallback": "nodo:code-inline",
	});
}

export default Component;
