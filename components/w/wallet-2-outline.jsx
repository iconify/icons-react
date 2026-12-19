import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lk6c1cc5t.css';
import '../../css/k/kv1bw57od.css';
import '../../css/o/o8q84llhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lk6c1cc5t"/><path class="kv1bw57od"/><path class="o8q84llhc"/></g>`,
		"fallback": "fmicon:wallet-2-outline",
	});
}

export default Component;
