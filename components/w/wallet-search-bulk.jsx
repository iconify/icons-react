import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/y/yag5f2ujw.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/r/r_hpht-ag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cnuovxbxi"/><path class="yag5f2ujw"/><path class="nlfqqub6j"/><path class="r_hpht-ag"/></g>`,
		"fallback": "fmicon:wallet-search-bulk",
	});
}

export default Component;
