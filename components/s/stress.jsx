import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e64s1obxe.css';
import '../../css/t/t3ux9-bfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e64s1obxe"/><path class="t3ux9-bfm"/></g>`,
		"fallback": "nodo:stress",
	});
}

export default Component;
