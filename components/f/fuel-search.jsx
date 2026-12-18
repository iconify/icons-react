import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w33cskbxl.css';
import '../../css/r/r6e5iwbpy.css';
import '../../css/o/oljnwz6pu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w33cskbxl"/><rect class="r6e5iwbpy"/><path class="oljnwz6pu"/></g>`,
		"fallback": "nodo:fuel-search",
	});
}

export default Component;
