import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_kvc8ban.css';
import '../../css/o/orlcj5b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_kvc8ban"/><line x1="9" x2="6.35" y1="15" y2="17.65"/><path class="orlcj5b_i"/></g>`,
		"fallback": "nodo:drumstick",
	});
}

export default Component;
