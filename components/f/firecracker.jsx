import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o9e1v-byc.css';
import '../../css/a/a2s4wab1x.css';
import '../../css/n/n8e74ibbd.css';
import '../../css/u/u8smx-bwj.css';
import '../../css/b/bya2orbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o9e1v-byc wm-k"/><ellipse class="a2s4wab1x wm-k"/><path class="n8e74ibbd"/><path class="u8smx-bwj wm-a"/><path class="bya2orbdi wm-deco"/></g>`,
		"fallback": "withicons:firecracker",
	});
}

export default Component;
