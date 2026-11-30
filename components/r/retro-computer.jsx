import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mp5gldbgj.css';
import '../../css/i/ib8jxpbjs.css';
import '../../css/z/z_x4mnbci.css';
import '../../css/y/yepyoezen.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mp5gldbgj"/><path class="ib8jxpbjs"/><path class="z_x4mnbci"/><path class="yepyoezen"/></g>`,
		"fallback": "kubai-duotone:retro-computer",
	});
}

export default Component;
