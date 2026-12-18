import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fqanbiucn.css';
import '../../css/w/ws29-jb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fqanbiucn"/><path class="ws29-jb4k"/></g>`,
		"fallback": "nodo:kettlebell",
	});
}

export default Component;
