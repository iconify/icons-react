import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wn9q_d16j.css';
import '../../css/t/t4dhpqbzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wn9q_d16j"/><line x1="7.5" x2="5.5" y1="13" y2="3.5"/><line x1="7.5" x2="7.5" y1="13" y2="19.81"/><line x1="15.5" x2="15.5" y1="13" y2="20.09"/><path class="t4dhpqbzm"/></g>`,
		"fallback": "nodo:rocking-chair",
	});
}

export default Component;
