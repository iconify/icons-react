import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jmxurkbmw.css';
import '../../css/t/tssd8hy9b.css';
import '../../css/q/qxbjh0bgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jmxurkbmw"/><circle class="tssd8hy9b"/><path class="qxbjh0bgh"/></g>`,
		"fallback": "nodo:instant-camera",
	});
}

export default Component;
