import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hj8i71fjm.css';
import '../../css/f/f7syx94iu.css';
import '../../css/x/x_7-iwawr.css';
import '../../css/k/kx-7x-bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hj8i71fjm"/><path class="f7syx94iu"/><path class="x_7-iwawr"/><path class="kx-7x-bxf"/></g>`,
		"fallback": "biskit:lamp",
	});
}

export default Component;
