import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z20rmvbfv.css';
import '../../css/l/lh_d7eb-v.css';
import '../../css/t/tili_qbfc.css';
import '../../css/l/l19oqabzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z20rmvbfv"/><circle class="lh_d7eb-v"/><circle class="tili_qbfc"/><path class="l19oqabzb"/><line x1="3" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:queue",
	});
}

export default Component;
