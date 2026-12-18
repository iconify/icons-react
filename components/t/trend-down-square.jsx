import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/r/rtonv2bak.css';
import '../../css/c/cf3o5xpwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="rtonv2bak"/><path class="cf3o5xpwz"/></g>`,
		"fallback": "biskit:trend-down-square",
	});
}

export default Component;
