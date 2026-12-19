import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k865jjb1s.css';
import '../../css/t/th7sllp8o.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k865jjb1s"/><path class="th7sllp8o"/><path class="saga-gbhu"/><path class="o0_jbabtw"/></g>`,
		"fallback": "fmicon:empty-wallet-outline",
	});
}

export default Component;
