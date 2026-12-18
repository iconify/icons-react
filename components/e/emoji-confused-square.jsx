import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/fys-v5buj.css';
import '../../css/u/uetwkzbkc.css';
import '../../css/n/n0fhg8bgh.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="fys-v5buj"/><path class="uetwkzbkc"/><path class="n0fhg8bgh"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:emoji-confused-square",
	});
}

export default Component;
