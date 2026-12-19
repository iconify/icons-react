import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-4j92goj.css';
import '../../css/j/jzaum-b0y.css';
import '../../css/f/f7bc5zu_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v-4j92goj"/><path class="jzaum-b0y"/><path class="f7bc5zu_z"/></g>`,
		"fallback": "fmicon:html-3-outline",
	});
}

export default Component;
