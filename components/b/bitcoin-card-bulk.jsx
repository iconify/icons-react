import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x--qfw79m.css';
import '../../css/m/mm7ai8b8i.css';
import '../../css/w/w5gs0zxip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x--qfw79m"/><path class="mm7ai8b8i"/><path class="w5gs0zxip"/></g>`,
		"fallback": "fmicon:bitcoin-card-bulk",
	});
}

export default Component;
