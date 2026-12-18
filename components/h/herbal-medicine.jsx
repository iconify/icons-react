import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/usupbvbyz.css';
import '../../css/l/lqm5sho6n.css';
import '../../css/a/ahs3s-13z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="usupbvbyz"/><rect class="lqm5sho6n"/><path class="ahs3s-13z"/><line x1="15.5" x2="18.75" y1="21" y2="15.25"/><line x1="6" x2="10.5" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:herbal-medicine",
	});
}

export default Component;
