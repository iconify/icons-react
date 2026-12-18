import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7usvwbij.css';
import '../../css/w/w3c_g5ymu.css';
import '../../css/p/p-qvebc1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="h7usvwbij"/><line x1="9" x2="9" y1="3" y2="7"/><line x1="15" x2="15" y1="3" y2="7"/><circle class="w3c_g5ymu"/><path class="p-qvebc1m"/></g>`,
		"fallback": "nodo:smart-plug",
	});
}

export default Component;
