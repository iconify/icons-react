import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mle56b92n.css';
import '../../css/p/p5_6ys37r.css';
import '../../css/l/lnnaaibla.css';
import '../../css/c/cgeuvabrs.css';
import '../../css/m/mrsltebjz.css';
import '../../css/a/az7ulrbzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mle56b92n"/><path class="p5_6ys37r"/><path class="lnnaaibla"/><path class="cgeuvabrs"/><path class="mrsltebjz"/><path class="az7ulrbzd"/></g>`,
		"fallback": "kineticons:theme-filled",
	});
}

export default Component;
