import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/q/qck46kbzv.css';
import '../../css/q/q9_4y4y4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v0wj94bqg"/><path class="qck46kbzv"/><path class="q9_4y4y4n"/></g>`,
		"fallback": "fmicon:directbox-receive-bold",
	});
}

export default Component;
