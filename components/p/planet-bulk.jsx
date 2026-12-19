import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/svl28czdl.css';
import '../../css/b/b_sw7pb6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="svl28czdl"/><path class="b_sw7pb6q"/></g>`,
		"fallback": "fmicon:planet-bulk",
	});
}

export default Component;
