import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xkz010pvu.css';
import '../../css/l/l-4boj7cl.css';
import '../../css/t/t4wpaijyc.css';
import '../../css/o/ogac021hk.css';
import '../../css/i/is9e_0bzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xkz010pvu"/><path class="l-4boj7cl"/><path class="t4wpaijyc"/><path class="ogac021hk"/><path class="is9e_0bzo"/></g>`,
		"fallback": "kineticons:map-minus-duotone",
	});
}

export default Component;
