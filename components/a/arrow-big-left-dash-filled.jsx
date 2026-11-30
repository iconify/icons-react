import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b9x4yi3me.css';
import '../../css/o/o6-r4acuv.css';
import '../../css/p/pxb99sbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b9x4yi3me"/><path class="o6-r4acuv"/><path class="pxb99sbqc"/></g>`,
		"fallback": "kineticons:arrow-big-left-dash-filled",
	});
}

export default Component;
