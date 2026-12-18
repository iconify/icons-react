import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/smxw2nbap.css';
import '../../css/x/x48lvrbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="smxw2nbap"/><path class="x48lvrbtr"/></g>`,
		"fallback": "nodo:ear",
	});
}

export default Component;
