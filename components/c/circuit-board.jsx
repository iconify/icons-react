import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/le9zw4rhs.css';
import '../../css/o/o-u5dubtc.css';
import '../../css/w/wtrdaebmb.css';
import '../../css/t/tocdsrivu.css';
import '../../css/c/cf1lf7bwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="le9zw4rhs"/><path class="o-u5dubtc"/><path class="wtrdaebmb"/><path class="tocdsrivu"/><path class="cf1lf7bwl"/></g>`,
		"fallback": "kubai-line:circuit-board",
	});
}

export default Component;
