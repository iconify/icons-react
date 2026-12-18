import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/st-cfobvf.css';
import '../../css/o/ov-j81gyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="st-cfobvf"/><line x1="15.8" x2="20.75" y1="15.8" y2="20.75"/><path class="ov-j81gyz"/></g>`,
		"fallback": "nodo:ai-search",
	});
}

export default Component;
