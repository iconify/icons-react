import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hoadj3nds.css';
import '../../css/q/qb34-1bxa.css';
import '../../css/s/smtd92ddr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hoadj3nds"/><path class="qb34-1bxa"/><path class="smtd92ddr"/></g>`,
		"fallback": "fmicon:eos-eos-bulk",
	});
}

export default Component;
