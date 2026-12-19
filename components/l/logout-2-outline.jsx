import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5abcibua.css';
import '../../css/f/fhrqm-lgj.css';
import '../../css/j/jo9m4bbax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x5abcibua"/><path class="fhrqm-lgj"/><path class="jo9m4bbax"/></g>`,
		"fallback": "fmicon:logout-2-outline",
	});
}

export default Component;
