import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/d/dirljjeiy.css';
import '../../css/k/kvocpgb7m.css';
import '../../css/j/j5zgzdbxh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="dirljjeiy"/><path class="kvocpgb7m"/><path class="j5zgzdbxh"/></g>`,
		"fallback": "kubai-duotone:play-pause",
	});
}

export default Component;
