import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lxyc36bvn.css';
import '../../css/i/ijgoqwvgd.css';
import '../../css/j/jr9y43tla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lxyc36bvn"/><path class="ijgoqwvgd"/><path class="jr9y43tla"/></g>`,
		"fallback": "fmicon:presention-chart-bold",
	});
}

export default Component;
