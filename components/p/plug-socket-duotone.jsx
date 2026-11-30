import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/s2otp9flj.css';
import '../../css/p/p3ntj0cbi.css';
import '../../css/c/c438ceftc.css';
import '../../css/m/mlhk78k2d.css';
import '../../css/f/fhdqa3bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="s2otp9flj"/><path class="p3ntj0cbi"/><path class="c438ceftc"/><path class="mlhk78k2d"/><path class="fhdqa3bka"/></g>`,
		"fallback": "kineticons:plug-socket-duotone",
	});
}

export default Component;
