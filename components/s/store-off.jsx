import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kunwm-y6d.css';
import '../../css/g/gjqwdob4h.css';
import '../../css/o/ogor7vb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kunwm-y6d"/><path class="gjqwdob4h"/><path class="ogor7vb_q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:store-off",
	});
}

export default Component;
