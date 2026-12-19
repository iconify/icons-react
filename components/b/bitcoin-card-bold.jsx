import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bepc3flsv.css';
import '../../css/i/i0z-kttsq.css';
import '../../css/g/gpt0dlb2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bepc3flsv"/><path class="i0z-kttsq"/><path class="gpt0dlb2l"/></g>`,
		"fallback": "fmicon:bitcoin-card-bold",
	});
}

export default Component;
