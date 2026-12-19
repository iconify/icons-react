import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qyntkabje.css';
import '../../css/c/cz44gmbhw.css';
import '../../css/k/kshzaeabg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qyntkabje"/><path class="cz44gmbhw"/><path class="kshzaeabg"/></g>`,
		"fallback": "fmicon:timer-start-bold",
	});
}

export default Component;
