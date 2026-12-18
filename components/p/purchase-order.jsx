import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mq0jnbkst.css';
import '../../css/k/kcxgm_36z.css';
import '../../css/h/h4tblxbhp.css';
import '../../css/f/fljhlpb2t.css';
import '../../css/p/p_3-6mb9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mq0jnbkst"/><path class="kcxgm_36z"/><line x1="7.5" x2="11.5" y1="6" y2="6"/><path class="h4tblxbhp"/><circle class="fljhlpb2t"/><circle class="p_3-6mb9v"/></g>`,
		"fallback": "nodo:purchase-order",
	});
}

export default Component;
