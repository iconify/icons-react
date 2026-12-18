import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s5-9cx0gp.css';
import '../../css/c/c_yjxtx0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s5-9cx0gp"/><path class="c_yjxtx0o"/><line x1="12" x2="12" y1="12" y2="15"/></g>`,
		"fallback": "nodo:electric-shaver",
	});
}

export default Component;
