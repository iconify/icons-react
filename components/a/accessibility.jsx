import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/h/h-9wn_bpx.css';
import '../../css/n/nh3kv-4fe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="h-9wn_bpx"/><path class="nh3kv-4fe"/><line x1="12" x2="14.25" y1="13.5" y2="17"/></g>`,
		"fallback": "nodo:accessibility",
	});
}

export default Component;
