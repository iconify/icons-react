import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y3aa67b4z.css';
import '../../css/g/gw9-rg1cg.css';
import '../../css/b/btpssibvm.css';
import '../../css/g/g-g9tgyve.css';
import '../../css/v/vi3lb2qzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y3aa67b4z"/><path class="gw9-rg1cg"/><path class="btpssibvm wm-a"/><path class="g-g9tgyve"/><path class="vi3lb2qzp"/></g>`,
		"fallback": "withicons:map-pinned-duo",
	});
}

export default Component;
