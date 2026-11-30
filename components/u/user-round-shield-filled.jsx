import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yzoi8eb1o.css';
import '../../css/f/f64o1xb1m.css';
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
		"content": `<g class="dt0cm9dhy"><path class="yzoi8eb1o"/><path class="f64o1xb1m"/><path class="uqwnyhbyu"/><path class="nowrnsble"/></g>`,
		"fallback": "kineticons:user-round-shield-filled",
	});
}

export default Component;
