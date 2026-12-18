import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x582_z7vu.css';
import '../../css/a/a52_jcbbd.css';
import '../../css/k/kl5reubcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="x582_z7vu"/><path class="a52_jcbbd"/><path class="kl5reubcc"/></g>`,
		"fallback": "biskit:map",
	});
}

export default Component;
