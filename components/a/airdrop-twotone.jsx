import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/otxocxbhy.css';
import '../../css/i/ivabj7jhk.css';
import '../../css/r/rzztwf_zz.css';
import '../../css/m/m8yn2mbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="otxocxbhy"/><path class="ivabj7jhk"/><path class="rzztwf_zz"/><path class="m8yn2mbzr"/></g>`,
		"fallback": "fmicon:airdrop-twotone",
	});
}

export default Component;
