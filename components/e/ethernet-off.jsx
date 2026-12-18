import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uz8t0yiof.css';
import '../../css/u/utxmjkb5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uz8t0yiof"/><path class="utxmjkb5k"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:ethernet-off",
	});
}

export default Component;
