import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ufkzg_pet.css';
import '../../css/h/haotylxmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ufkzg_pet"/><path class="haotylxmq"/></g>`,
		"fallback": "nodo:handprint",
	});
}

export default Component;
