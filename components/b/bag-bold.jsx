import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/keto4qxtj.css';
import '../../css/n/nflq6ob2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="keto4qxtj"/><path class="nflq6ob2p"/></g>`,
		"fallback": "fmicon:bag-bold",
	});
}

export default Component;
