import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1du7dd2p.css';
import '../../css/d/d9x9go6ms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1du7dd2p"/><path class="d9x9go6ms"/></g>`,
		"fallback": "nodo:turn-sharp-left",
	});
}

export default Component;
