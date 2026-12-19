import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nabrc2b5n.css';
import '../../css/m/mck8s4ycj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nabrc2b5n"/><path class="mck8s4ycj"/></g>`,
		"fallback": "fmicon:toggle-on-bulk",
	});
}

export default Component;
