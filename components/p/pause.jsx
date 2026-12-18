import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ts8z8cc3r.css';
import '../../css/r/r51b8rdbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ts8z8cc3r"/><rect class="r51b8rdbu"/></g>`,
		"fallback": "nodo:pause",
	});
}

export default Component;
