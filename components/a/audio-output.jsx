import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5q-6vbrf.css';
import '../../css/y/y58k7bb-w.css';
import '../../css/l/l5goj9tdn.css';
import '../../css/l/lw5q9cc5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="m5q-6vbrf"/><circle class="y58k7bb-w"/><circle class="l5goj9tdn"/><line x1="16" x2="21" y1="12" y2="12"/><path class="lw5q9cc5m"/></g>`,
		"fallback": "nodo:audio-output",
	});
}

export default Component;
