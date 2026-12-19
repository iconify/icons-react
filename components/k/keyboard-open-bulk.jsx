import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjgw4qb5o.css';
import '../../css/l/lk4pp3f9j.css';
import '../../css/w/w-21en70v.css';
import '../../css/l/l8d3x4bez.css';
import '../../css/n/nx-znmb4a.css';
import '../../css/o/owcdy2-rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tjgw4qb5o"/><path class="lk4pp3f9j"/><path class="w-21en70v"/><path class="l8d3x4bez"/><path class="nx-znmb4a"/><path class="owcdy2-rl"/></g>`,
		"fallback": "fmicon:keyboard-open-bulk",
	});
}

export default Component;
