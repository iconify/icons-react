import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/ppj7az8ko.css';
import '../../css/n/nzt2s-bnq.css';
import '../../css/x/xccpu9bus.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ppj7az8ko"/><path class="nzt2s-bnq"/><path class="xccpu9bus"/><path class="s10_f2bqs"/></g>`,
		"fallback": "fmicon:trade-bulk",
	});
}

export default Component;
