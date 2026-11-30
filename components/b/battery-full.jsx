import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/trmq65bbv.css';
import '../../css/r/ru4gl_q7x.css';
import '../../css/o/o2hgwkblz.css';
import '../../css/m/mv1sa3b-l.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="trmq65bbv"/><path class="ru4gl_q7x"/><path class="o2hgwkblz"/><path class="mv1sa3b-l"/></g>`,
		"fallback": "kubai-duotone:battery-full",
	});
}

export default Component;
