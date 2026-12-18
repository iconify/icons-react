import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s8ryg-6gb.css';
import '../../css/r/regqetxde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s8ryg-6gb"/><rect class="regqetxde"/><line x1="18.5" x2="14.5" y1="16.75" y2="7"/></g>`,
		"fallback": "nodo:phone-stand",
	});
}

export default Component;
