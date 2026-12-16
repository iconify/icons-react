import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/p/pe_1slb3d.css';
import '../../css/y/y6eu16wka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="pe_1slb3d"/><path class="wm-a y6eu16wka"/></g>`,
		"fallback": "withicons:sliders-horizontal-solid",
	});
}

export default Component;
