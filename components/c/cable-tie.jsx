import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpalj2blb.css';
import '../../css/p/pg6gwubkh.css';
import '../../css/s/s5viyubzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpalj2blb"/><rect class="pg6gwubkh"/><path class="s5viyubzo"/></g>`,
		"fallback": "nodo:cable-tie",
	});
}

export default Component;
