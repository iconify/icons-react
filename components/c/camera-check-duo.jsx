import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8pp2093p.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mv8q6-bkq.css';
import '../../css/r/ra6abwbbu.css';
import '../../css/u/uvbnmrzfm.css';
import '../../css/e/em55labkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b8pp2093p secondary"/><g class="dt0cm9dhy primary"><path class="mv8q6-bkq"/><path class="ra6abwbbu"/><path class="uvbnmrzfm"/><path class="em55labkz"/></g>`,
		"fallback": "iconaut:camera-check-duo",
	});
}

export default Component;
