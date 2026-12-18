import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bjrg1abkx.css';
import '../../css/a/aeun-8buo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bjrg1abkx"/><path class="aeun-8buo"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:atm-off",
	});
}

export default Component;
