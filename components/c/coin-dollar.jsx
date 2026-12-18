import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/s/snpvwcbed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="snpvwcbed"/><line x1="12" x2="12" y1="5.75" y2="7.5"/><line x1="12" x2="12" y1="16.5" y2="18.25"/></g>`,
		"fallback": "nodo:coin-dollar",
	});
}

export default Component;
