import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h84dd9lju.css';
import '../../css/b/b5gmmbbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h84dd9lju"/><path class="b5gmmbbbe"/></g>`,
		"fallback": "nodo:balloon",
	});
}

export default Component;
