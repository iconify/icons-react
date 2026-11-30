import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vi2rdibth.css';
import '../../css/j/jk-_ue1bs.css';
import '../../css/c/cakpvw1ua.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vi2rdibth"/><path class="jk-_ue1bs"/><path class="cakpvw1ua"/></g>`,
		"fallback": "kubai-duotone:mushroom",
	});
}

export default Component;
