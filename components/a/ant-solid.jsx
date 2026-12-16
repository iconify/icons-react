import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ym3y1w32o.css';
import '../../css/j/j-w1u1nac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wm-k ym3y1w32o"/><path class="j-w1u1nac wm-a"/></g>`,
		"fallback": "withicons:ant-solid",
	});
}

export default Component;
