import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gd0i9cdxp.css';
import '../../css/l/lv78lib8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gd0i9cdxp"/><path class="lv78lib8e wm-a"/></g>`,
		"fallback": "withicons:chart-radar",
	});
}

export default Component;
