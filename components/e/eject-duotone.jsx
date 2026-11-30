import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fy5awrtdb.css';
import '../../css/x/xnu1iwbty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fy5awrtdb"/><path class="xnu1iwbty"/><path class="fy5awrtdb"/><path class="xnu1iwbty"/></g>`,
		"fallback": "kineticons:eject-duotone",
	});
}

export default Component;
