import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t03cippdm.css';
import '../../css/l/lu1s54bpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t03cippdm"/><line x1="17.75" x2="17.75" y1="11.5" y2="13.5"/><path class="lu1s54bpq"/></g>`,
		"fallback": "nodo:hand-victory",
	});
}

export default Component;
