import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pvi32_bit.css';
import '../../css/i/ieiggxb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pvi32_bit"/><path class="pvi32_bit"/><path class="ieiggxb6a"/></g>`,
		"fallback": "fmicon:chart-success-bold",
	});
}

export default Component;
