import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewe_n-bdo.css';
import '../../css/c/c7l5g74kr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ewe_n-bdo"/><path class="c7l5g74kr"/></g>`,
		"fallback": "nodo:door-unlock",
	});
}

export default Component;
