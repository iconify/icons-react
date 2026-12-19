import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3gun1dsz.css';
import '../../css/i/ija90tbdw.css';
import '../../css/u/uxpt57bbc.css';
import '../../css/e/ebn2ajk_e.css';
import '../../css/p/pu9w-actg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g3gun1dsz"/><path class="ija90tbdw"/><path class="uxpt57bbc"/><path class="ebn2ajk_e"/><path class="pu9w-actg"/></g>`,
		"fallback": "fmicon:format-square-bulk",
	});
}

export default Component;
