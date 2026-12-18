import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nl1o82bph.css';
import '../../css/j/j-97t6czk.css';
import '../../css/j/judicibpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="nl1o82bph"/><circle class="j-97t6czk"/><path class="judicibpg"/></g>`,
		"fallback": "nodo:peer-to-peer",
	});
}

export default Component;
