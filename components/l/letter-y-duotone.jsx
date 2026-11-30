import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rx_fmrb1d.css';
import '../../css/k/kl9jlxbqp.css';
import '../../css/a/a6tpycbpp.css';
import '../../css/b/bxgn21bls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rx_fmrb1d"/><path class="kl9jlxbqp"/><path class="a6tpycbpp"/><path class="bxgn21bls"/></g>`,
		"fallback": "kineticons:letter-y-duotone",
	});
}

export default Component;
