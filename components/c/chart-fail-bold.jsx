import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ieiggxb6a.css';
import '../../css/h/h_7gzhbza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ieiggxb6a"/><path class="h_7gzhbza"/></g>`,
		"fallback": "fmicon:chart-fail-bold",
	});
}

export default Component;
