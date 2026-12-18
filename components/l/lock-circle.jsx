import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kxp3vhz1t.css';
import '../../css/s/sty5l2-zz.css';
import '../../css/k/kz55g1boh.css';
import '../../css/q/q5rhjrbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kxp3vhz1t"/><path class="sty5l2-zz"/><path class="kz55g1boh"/><path class="q5rhjrbrn"/></g>`,
		"fallback": "biskit:lock-circle",
	});
}

export default Component;
