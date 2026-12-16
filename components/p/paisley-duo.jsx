import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pwkvubzfy.css';
import '../../css/m/mzmzn8bwm.css';
import '../../css/y/yklzv5ban.css';
import '../../css/v/vam2awb9q.css';
import '../../css/n/nar_tc8za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pwkvubzfy wm-k"/><path class="mzmzn8bwm wm-k"/><path class="wm-k yklzv5ban"/><path class="vam2awb9q wm-a"/><circle class="nar_tc8za wm-a"/></g>`,
		"fallback": "withicons:paisley-duo",
	});
}

export default Component;
