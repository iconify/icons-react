import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/beqsu9rsp.css';
import '../../css/o/oyqqr-bww.css';
import '../../css/k/k1-r6wpkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="beqsu9rsp"/><path class="oyqqr-bww"/><path class="k1-r6wpkh"/></g>`,
		"fallback": "fmicon:brifecase-tick-bulk",
	});
}

export default Component;
