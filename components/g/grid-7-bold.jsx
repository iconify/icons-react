import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ozk0gqa-x.css';
import '../../css/q/qielcpcod.css';
import '../../css/p/pcchvacgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ozk0gqa-x"/><path class="qielcpcod"/><path class="pcchvacgw"/></g>`,
		"fallback": "fmicon:grid-7-bold",
	});
}

export default Component;
