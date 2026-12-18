import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d_unazb5s.css';
import '../../css/n/n-epqxbqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d_unazb5s"/><path class="n-epqxbqz"/></g>`,
		"fallback": "nodo:reply-all",
	});
}

export default Component;
