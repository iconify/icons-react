import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s-011ib3a.css';
import '../../css/w/wl7sj5bqy.css';
import '../../css/k/kx5_bo8za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s-011ib3a"/><line x1="10" x2="10" y1="16" y2="8"/><path class="wl7sj5bqy"/><line x1="14" x2="14" y1="8" y2="16"/><path class="kx5_bo8za"/></g>`,
		"fallback": "nodo:data-usage",
	});
}

export default Component;
