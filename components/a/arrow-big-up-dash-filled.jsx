import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ed9a8lxrw.css';
import '../../css/f/f59de05vm.css';
import '../../css/m/m91it7bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ed9a8lxrw"/><path class="f59de05vm"/><path class="m91it7bsg"/></g>`,
		"fallback": "kineticons:arrow-big-up-dash-filled",
	});
}

export default Component;
