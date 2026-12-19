import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k3tngdcnq.css';
import '../../css/w/wcr4x6epd.css';
import '../../css/q/qvqjp9saq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k3tngdcnq"/><path class="wcr4x6epd"/><path class="qvqjp9saq"/></g>`,
		"fallback": "fmicon:text-bold-bold",
	});
}

export default Component;
