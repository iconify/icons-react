import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/l/lajzl5bbl.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/a/aorf3qbcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="lajzl5bbl"/><path class="p5yhjj79m"/><path class="aorf3qbcf"/></g>`,
		"fallback": "fmicon:textalign-right-outline",
	});
}

export default Component;
