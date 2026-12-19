import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hy91rsb3f.css';
import '../../css/h/hbsic7bel.css';
import '../../css/t/trpsd-brt.css';
import '../../css/f/fyuqfubla.css';
import '../../css/k/kdlqg094d.css';
import '../../css/u/u3uj1rahn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hy91rsb3f"/><path class="hbsic7bel"/><path class="trpsd-brt"/><path class="fyuqfubla"/><path class="kdlqg094d"/><path class="u3uj1rahn"/></g>`,
		"fallback": "fmicon:message-search-outline",
	});
}

export default Component;
