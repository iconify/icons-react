import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtkhtlb_y.css';
import '../../css/o/on--g3b8m.css';
import '../../css/x/xeu1mhbzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qtkhtlb_y"/><circle class="on--g3b8m"/><circle class="xeu1mhbzu"/></g>`,
		"fallback": "nodo:onesie",
	});
}

export default Component;
