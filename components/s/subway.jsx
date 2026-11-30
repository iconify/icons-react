import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mp5gldbgj.css';
import '../../css/y/yfkbnyl5m.css';
import '../../css/u/uaehq5dzr.css';
import '../../css/h/h1vp2ob1r.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mp5gldbgj"/><path class="yfkbnyl5m"/><path class="uaehq5dzr"/><path class="h1vp2ob1r"/></g>`,
		"fallback": "kubai-duotone:subway",
	});
}

export default Component;
