import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/r/roeckn8rd.css';
import '../../css/g/g4f7pz42g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z09_jkr6y"/><path class="roeckn8rd"/><path class="g4f7pz42g"/></g>`,
		"fallback": "fmicon:user-search-bulk",
	});
}

export default Component;
