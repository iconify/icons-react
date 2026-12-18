import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywfc_z2mj.css';
import '../../css/q/qhaqcg_2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ywfc_z2mj"/><path class="qhaqcg_2b"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:share-off",
	});
}

export default Component;
