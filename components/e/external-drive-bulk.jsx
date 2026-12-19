import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l8ll51b5k.css';
import '../../css/b/bbf8ms-qe.css';
import '../../css/a/aepav8bqq.css';
import '../../css/m/muonkr_om.css';
import '../../css/b/b-naigbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l8ll51b5k"/><path class="bbf8ms-qe"/><path class="aepav8bqq"/><path class="muonkr_om"/><path class="b-naigbfh"/></g>`,
		"fallback": "fmicon:external-drive-bulk",
	});
}

export default Component;
