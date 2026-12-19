import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c4p-t_b3m.css';
import '../../css/r/r3_gzsbgd.css';
import '../../css/b/bf33elb2c.css';
import '../../css/f/fst75ib6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c4p-t_b3m"/><path class="r3_gzsbgd"/><path class="bf33elb2c"/><path class="fst75ib6y"/></g>`,
		"fallback": "fmicon:bag-tick-2-bulk",
	});
}

export default Component;
