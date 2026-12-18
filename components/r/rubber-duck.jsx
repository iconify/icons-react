import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ru-2f5b_l.css';
import '../../css/i/if-7g3bid.css';
import '../../css/o/o9gyqbdyk.css';
import '../../css/r/rkucoccwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ru-2f5b_l"/><path class="if-7g3bid"/><circle class="o9gyqbdyk"/><path class="rkucoccwp"/></g>`,
		"fallback": "nodo:rubber-duck",
	});
}

export default Component;
