import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2dceybsa.css';
import '../../css/u/uzjyku5co.css';
import '../../css/r/rs1l_uqmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="o2dceybsa"/><path class="uzjyku5co"/><rect class="rs1l_uqmf"/><line x1="5.5" x2="18.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:stamp",
	});
}

export default Component;
