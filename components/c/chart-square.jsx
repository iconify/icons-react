import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/i/idzo-7lag.css';
import '../../css/l/lr_2cn0mp.css';
import '../../css/f/f2q3t2pnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="idzo-7lag"/><path class="lr_2cn0mp"/><path class="f2q3t2pnh"/></g>`,
		"fallback": "biskit:chart-square",
	});
}

export default Component;
