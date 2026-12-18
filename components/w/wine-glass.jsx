import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0mj43dad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0mj43dad"/><line x1="12" x2="12" y1="13.25" y2="20.75"/><line x1="8" x2="16" y1="20.75" y2="20.75"/><line x1="6.3" x2="17.7" y1="7.25" y2="7.25"/></g>`,
		"fallback": "nodo:wine-glass",
	});
}

export default Component;
