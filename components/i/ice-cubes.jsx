import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hou73ituj.css';
import '../../css/t/tfi9y2i-a.css';
import '../../css/m/ma7n6hbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hou73ituj"/><path class="tfi9y2i-a"/><path class="ma7n6hbjv"/></g>`,
		"fallback": "nodo:ice-cubes",
	});
}

export default Component;
