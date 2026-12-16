import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oo85pfo-x.css';
import '../../css/z/z9n4faccj.css';
import '../../css/n/nw67smg1v.css';
import '../../css/y/yel5rqbla.css';
import '../../css/f/fu3adh8dk.css';
import '../../css/l/lt5k9bbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oo85pfo-x wm-shadow"/><path class="z9n4faccj"/><path class="nw67smg1v"/><path class="yel5rqbla"/><path class="fu3adh8dk"/><path class="lt5k9bbby"/></g>`,
		"fallback": "withicons-retro:castle",
	});
}

export default Component;
