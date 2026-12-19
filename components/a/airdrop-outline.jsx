import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zb3bcr1qu.css';
import '../../css/v/vqhyqkgww.css';
import '../../css/z/zqgt4kbfv.css';
import '../../css/s/sbfobi48w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zb3bcr1qu"/><path class="vqhyqkgww"/><path class="zqgt4kbfv"/><path class="sbfobi48w"/></g>`,
		"fallback": "fmicon:airdrop-outline",
	});
}

export default Component;
