import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/a/ayimttukz.css';
import '../../css/y/yvjdm_11i.css';
import '../../css/g/gnuadvb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="ayimttukz"/><path class="yvjdm_11i"/><path class="gnuadvb3n"/></g>`,
		"fallback": "fmicon:chart-3-outline",
	});
}

export default Component;
