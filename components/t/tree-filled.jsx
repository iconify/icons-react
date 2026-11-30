import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a58x_7bqt.css';
import '../../css/x/x3b1tsepz.css';
import '../../css/l/lr02_ebwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a58x_7bqt"/><path class="x3b1tsepz"/><path class="lr02_ebwb"/></g>`,
		"fallback": "kineticons:tree-filled",
	});
}

export default Component;
