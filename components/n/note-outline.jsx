import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t57-xbcxc.css';
import '../../css/d/d3z1ah32c.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t57-xbcxc"/><path class="d3z1ah32c"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g>`,
		"fallback": "fmicon:note-outline",
	});
}

export default Component;
