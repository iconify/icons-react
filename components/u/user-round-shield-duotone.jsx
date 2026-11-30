import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k3_tzugmu.css';
import '../../css/u/uqwnyhbyu.css';
import '../../css/n/nowrnsble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k3_tzugmu"/><path class="uqwnyhbyu"/><path class="nowrnsble"/><path class="uqwnyhbyu"/></g>`,
		"fallback": "kineticons:user-round-shield-duotone",
	});
}

export default Component;
