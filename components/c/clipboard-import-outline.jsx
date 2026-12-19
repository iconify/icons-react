import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/p/p_l2962lg.css';
import '../../css/b/bsp5-ibpe.css';
import '../../css/i/il02gd1xg.css';
import '../../css/j/jy4vitbex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z3xgsmbkk"/><path class="p_l2962lg"/><path class="bsp5-ibpe"/><path class="il02gd1xg"/><path class="jy4vitbex"/></g>`,
		"fallback": "fmicon:clipboard-import-outline",
	});
}

export default Component;
