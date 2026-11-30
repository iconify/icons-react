import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/y/yb77oxbsr.css';
import '../../css/o/oryewxbge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="yb77oxbsr"/><path class="oryewxbge"/></g>`,
		"fallback": "kineticons:storm-duotone",
	});
}

export default Component;
