import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/v-y8263ll.css';
import '../../css/n/n23v0tbfw.css';
import '../../css/v/vuzebab5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="v-y8263ll"/><path class="n23v0tbfw"/><path class="vuzebab5j"/></g>`,
		"fallback": "reicon:dribbble",
	});
}

export default Component;
