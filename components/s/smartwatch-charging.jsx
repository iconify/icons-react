import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l53i_eboy.css';
import '../../css/x/xzyupwbgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="l53i_eboy"/><path class="xzyupwbgr"/></g>`,
		"fallback": "nodo:smartwatch-charging",
	});
}

export default Component;
