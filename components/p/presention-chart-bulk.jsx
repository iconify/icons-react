import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e5mn15lyo.css';
import '../../css/l/lxyc36bvn.css';
import '../../css/i/ijgoqwvgd.css';
import '../../css/q/qp1hsab0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e5mn15lyo"/><path class="lxyc36bvn"/><path class="ijgoqwvgd"/><path class="qp1hsab0w"/></g>`,
		"fallback": "fmicon:presention-chart-bulk",
	});
}

export default Component;
