import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vfxhtnb-l.css';
import '../../css/q/qhkh45bgw.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vfxhtnb-l"/><path class="qhkh45bgw"/></g>`,
		"fallback": "pullo:drum-duotone",
	});
}

export default Component;
