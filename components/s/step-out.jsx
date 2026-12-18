import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xco9fqbta.css';
import '../../css/p/pp54i94hx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xco9fqbta"/><line x1="12" x2="12" y1="18.5" y2="3"/><path class="pp54i94hx"/></g>`,
		"fallback": "nodo:step-out",
	});
}

export default Component;
