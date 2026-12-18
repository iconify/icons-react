import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp3zrnb_s.css';
import '../../css/j/jztlth9ed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lp3zrnb_s"/><rect class="jztlth9ed"/><line x1="9" x2="15" y1="10" y2="10"/><line x1="9" x2="12.5" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:modal",
	});
}

export default Component;
