import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zycrk0w6p.css';
import '../../css/l/lfc30-2ln.css';
import '../../css/f/f32_k8bty.css';
import '../../css/r/rykowobki.css';
import '../../css/k/kwtog-bfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zycrk0w6p"/><path class="lfc30-2ln"/><path class="f32_k8bty"/><path class="rykowobki"/><path class="kwtog-bfi"/><path class="kwtog-bfi"/></g>`,
		"fallback": "fmicon:routing-outline",
	});
}

export default Component;
