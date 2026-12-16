import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y4edlk8up.css';
import '../../css/a/a37de9bng.css';
import '../../css/s/s8otp9tmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="wm-k y4edlk8up"/><path class="a37de9bng wm-k"/><path class="s8otp9tmg wm-a"/></g>`,
		"fallback": "withicons:sun-snow",
	});
}

export default Component;
