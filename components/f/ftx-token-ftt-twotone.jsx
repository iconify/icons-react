import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/f/f45djb06t.css';
import '../../css/b/bvgt6dksb.css';
import '../../css/i/imgyejfau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qww-eqbwc"/><path class="f45djb06t"/><path class="bvgt6dksb"/><path class="imgyejfau"/></g>`,
		"fallback": "fmicon:ftx-token-ftt-twotone",
	});
}

export default Component;
