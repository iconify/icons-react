import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/m/m-uqvdkie.css';
import '../../css/s/suras-bkc.css';
import '../../css/n/nzkrm8s_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="m-uqvdkie"/><path class="suras-bkc"/><path class="nzkrm8s_u"/></g>`,
		"fallback": "biskit:bar-chart-grow-square",
	});
}

export default Component;
