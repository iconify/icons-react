import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ecwoeoqnq.css';
import '../../css/b/bqx8eybot.css';
import '../../css/t/tk87f_b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ecwoeoqnq"/><line x1="14.5" x2="9.5" y1="8" y2="16"/><circle class="bqx8eybot"/><circle class="tk87f_b7p"/></g>`,
		"fallback": "nodo:coupon",
	});
}

export default Component;
