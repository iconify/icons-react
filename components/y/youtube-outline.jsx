import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pbbq0qbnm.css';
import '../../css/z/z79ohbrwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pbbq0qbnm"/><path class="z79ohbrwp"/></g>`,
		"fallback": "fmicon:youtube-outline",
	});
}

export default Component;
