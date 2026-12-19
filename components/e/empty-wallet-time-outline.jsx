import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uq9tavbhu.css';
import '../../css/d/d5h5z4bwe.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/b/bgvhpkksh.css';
import '../../css/y/y6edn-bhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uq9tavbhu"/><path class="d5h5z4bwe"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="bgvhpkksh"/><path class="y6edn-bhl"/></g>`,
		"fallback": "fmicon:empty-wallet-time-outline",
	});
}

export default Component;
