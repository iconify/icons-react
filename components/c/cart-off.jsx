import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-k34i98w.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/g/g79dfsb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l-k34i98w"/><circle class="q0jc8obxd"/><path class="g79dfsb7q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:cart-off",
	});
}

export default Component;
