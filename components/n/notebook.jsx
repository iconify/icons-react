import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zwahleboa.css';
import '../../css/p/pnfya2b7k.css';
import '../../css/i/it37ly82a.css';
import '../../css/u/uf8-yobfn.css';
import '../../css/n/nh0917brr.css';
import '../../css/d/d-v-fxbil.css';
import '../../css/j/j5e722bgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="zwahleboa"/><path class="pnfya2b7k"/><path class="it37ly82a"/><path class="uf8-yobfn"/><path class="nh0917brr"/><path class="d-v-fxbil"/><path class="j5e722bgz"/></g>`,
		"fallback": "biskit:notebook",
	});
}

export default Component;
