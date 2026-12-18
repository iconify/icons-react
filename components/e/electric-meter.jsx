import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/djn6lybgu.css';
import '../../css/r/rp1b-7bpf.css';
import '../../css/t/t-67tfh7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="djn6lybgu"/><rect class="rp1b-7bpf"/><path class="t-67tfh7k"/></g>`,
		"fallback": "nodo:electric-meter",
	});
}

export default Component;
