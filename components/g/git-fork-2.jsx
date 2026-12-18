import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/c1ovrdrfe.css';
import '../../css/u/u1v1t1rsk.css';
import '../../css/k/kd9m0ccfn.css';
import '../../css/n/nyl9qgb1j.css';
import '../../css/y/yv2ij_07i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="c1ovrdrfe"/><path class="u1v1t1rsk"/><path class="kd9m0ccfn"/><path class="nyl9qgb1j"/><path class="yv2ij_07i"/></g>`,
		"fallback": "biskit:git-fork-2",
	});
}

export default Component;
