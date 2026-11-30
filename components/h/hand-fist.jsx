import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qm_r6kbre.css';
import '../../css/g/gtsudurlh.css';
import '../../css/f/fi89fibvj.css';
import '../../css/j/jg5-otbxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qm_r6kbre"/><path class="gtsudurlh"/><path class="fi89fibvj"/><path class="jg5-otbxi"/></g>`,
		"fallback": "kineticons:hand-fist",
	});
}

export default Component;
