import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfh2g5b2p.css';
import '../../css/f/f5-wzybro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mfh2g5b2p"/><path class="f5-wzybro"/></g>`,
		"fallback": "nodo:store",
	});
}

export default Component;
