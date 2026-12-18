import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/h/hj0yuccvk.css';
import '../../css/k/k0smctd-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_0eihbwc"/><circle class="jmxpclb3m"/><circle class="hj0yuccvk"/><circle class="k0smctd-d"/></g>`,
		"fallback": "nodo:cloud-snow",
	});
}

export default Component;
