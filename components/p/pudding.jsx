import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xknzh_b2s.css';
import '../../css/a/a987o3bxn.css';
import '../../css/o/oznxev1uj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xknzh_b2s"/><path class="a987o3bxn"/><circle class="oznxev1uj"/></g>`,
		"fallback": "nodo:pudding",
	});
}

export default Component;
