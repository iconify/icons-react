import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pc8kxrbew.css';
import '../../css/g/gz1hrsqcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pc8kxrbew"/><path class="gz1hrsqcf"/></g>`,
		"fallback": "nodo:coffee-bean",
	});
}

export default Component;
