import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ny7p50b8p.css';
import '../../css/d/dblaxgbuz.css';
import '../../css/n/num7a6bwg.css';
import '../../css/r/rmccdy1jv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ny7p50b8p"/><path class="dblaxgbuz"/><path class="num7a6bwg"/><path class="rmccdy1jv"/></g>`,
		"fallback": "fmicon:judge-bulk",
	});
}

export default Component;
