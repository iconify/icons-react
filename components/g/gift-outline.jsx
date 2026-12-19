import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o2p-ip0bz.css';
import '../../css/q/qhce-gbgf.css';
import '../../css/s/st7s689ly.css';
import '../../css/y/ymte_ubec.css';
import '../../css/r/rsupv3bbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o2p-ip0bz"/><path class="qhce-gbgf"/><path class="st7s689ly"/><path class="ymte_ubec"/><path class="rsupv3bbz"/></g>`,
		"fallback": "fmicon:gift-outline",
	});
}

export default Component;
