import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pw15s0b8h.css';
import '../../css/m/m0-tfwbgp.css';
import '../../css/i/ilsffx7gp.css';
import '../../css/e/e9zy6cbfd.css';
import '../../css/b/b26g59b1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pw15s0b8h"/><path class="m0-tfwbgp"/><path class="ilsffx7gp"/><path class="e9zy6cbfd"/><path class="b26g59b1l"/></g>`,
		"fallback": "fmicon:cup-bulk",
	});
}

export default Component;
