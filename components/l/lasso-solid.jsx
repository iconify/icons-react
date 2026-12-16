import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/liy36ocmr.css';
import '../../css/u/uksg6jbtf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="liy36ocmr wm-k"/><path class="uksg6jbtf wm-a"/></g>`,
		"fallback": "withicons:lasso-solid",
	});
}

export default Component;
