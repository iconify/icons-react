import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fs8mtwbtu.css';
import '../../css/v/ve7wmwbyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fs8mtwbtu"/><path class="ve7wmwbyv"/></g>`,
		"fallback": "nodo:nail",
	});
}

export default Component;
