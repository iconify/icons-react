import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzf-4bvyu.css';
import '../../css/x/x0ed1euan.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qzf-4bvyu"/><line x1="18" x2="18" y1="10" y2="3.5"/><path class="x0ed1euan"/></g>`,
		"fallback": "nodo:uptime",
	});
}

export default Component;
