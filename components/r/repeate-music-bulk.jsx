import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4ikkbpfv.css';
import '../../css/k/kwxpt-b9q.css';
import '../../css/y/y53d_nbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n4ikkbpfv"/><path class="kwxpt-b9q"/><path class="y53d_nbld"/></g>`,
		"fallback": "fmicon:repeate-music-bulk",
	});
}

export default Component;
