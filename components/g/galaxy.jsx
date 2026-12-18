import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhzu72ogj.css';
import '../../css/w/w5id_b8qp.css';
import '../../css/o/oxmzhrf0p.css';
import '../../css/o/o_bh6_bkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhzu72ogj"/><path class="w5id_b8qp"/><circle class="oxmzhrf0p"/><circle class="o_bh6_bkp"/></g>`,
		"fallback": "nodo:galaxy",
	});
}

export default Component;
