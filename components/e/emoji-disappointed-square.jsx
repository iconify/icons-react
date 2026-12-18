import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wci5mnbaz.css';
import '../../css/m/mat6ibn8o.css';
import '../../css/y/ya147lbwz.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="wci5mnbaz"/><path class="mat6ibn8o"/><path class="ya147lbwz"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:emoji-disappointed-square",
	});
}

export default Component;
