import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-hlk2h8i.css';
import '../../css/l/l6l6l-myy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-hlk2h8i"/><path class="l6l6l-myy"/></g>`,
		"fallback": "nodo:sleep-mask",
	});
}

export default Component;
