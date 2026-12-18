import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyliaqtnz.css';
import '../../css/l/l200w8bhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="7" y2="7"/><path class="jyliaqtnz"/><line x1="4" x2="20" y1="17" y2="17"/><path class="l200w8bhw"/></g>`,
		"fallback": "nodo:arrows-right",
	});
}

export default Component;
