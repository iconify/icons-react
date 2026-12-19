import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sanck2b1k.css';
import '../../css/t/teo9w1btd.css';
import '../../css/r/rvgxreb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sanck2b1k"/><path class="teo9w1btd"/><path class="rvgxreb1s"/></g>`,
		"fallback": "fmicon:ethereum-eth-bulk",
	});
}

export default Component;
