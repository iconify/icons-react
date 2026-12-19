import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/l/l-fl_9brc.css';
import '../../css/m/m5y7pu_-i.css';
import '../../css/c/cq6qfeb3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="l-fl_9brc"/><path class="m5y7pu_-i"/><path class="cq6qfeb3y"/></g>`,
		"fallback": "fmicon:gallery-import-outline",
	});
}

export default Component;
