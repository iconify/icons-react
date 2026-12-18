import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/km10ztgen.css';
import '../../css/i/igtvhybqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="km10ztgen"/><path class="igtvhybqk"/></g>`,
		"fallback": "nodo:history",
	});
}

export default Component;
