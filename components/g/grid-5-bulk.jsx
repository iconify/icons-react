import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jhd2srbij.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/f/fewj1obpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jhd2srbij"/><path class="chm_0_mrt"/><path class="fewj1obpx"/></g>`,
		"fallback": "fmicon:grid-5-bulk",
	});
}

export default Component;
