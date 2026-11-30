import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gpf3r5bdj.css';
import '../../css/u/uk0xtk7wl.css';
import '../../css/n/nr2r_1b7m.css';
import '../../css/m/me4ih5egx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gpf3r5bdj"/><path class="gpf3r5bdj"/><path class="uk0xtk7wl"/><path class="nr2r_1b7m"/><path class="me4ih5egx"/></g>`,
		"fallback": "kineticons:turtle-duotone",
	});
}

export default Component;
