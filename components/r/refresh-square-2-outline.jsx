import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qy6ey3zro.css';
import '../../css/t/taw73jbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qy6ey3zro"/><path class="taw73jbto"/></g>`,
		"fallback": "fmicon:refresh-square-2-outline",
	});
}

export default Component;
