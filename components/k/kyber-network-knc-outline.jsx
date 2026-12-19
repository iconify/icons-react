import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/don4cqbaa.css';
import '../../css/n/n0r3qfb3t.css';
import '../../css/d/dxb2gvb7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="don4cqbaa"/><path class="n0r3qfb3t"/><path class="dxb2gvb7f"/></g>`,
		"fallback": "fmicon:kyber-network-knc-outline",
	});
}

export default Component;
