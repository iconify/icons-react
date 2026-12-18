import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iz484x0xi.css';
import '../../css/b/b3qq3rbes.css';
import '../../css/t/tbac2icpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iz484x0xi"/><rect class="b3qq3rbes"/><path class="tbac2icpv"/><line x1="18.5" x2="18.5" y1="10.5" y2="20.5"/></g>`,
		"fallback": "nodo:cough-syrup",
	});
}

export default Component;
