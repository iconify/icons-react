import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/f/f45djb06t.css';
import '../../css/i/i2p61i-lw.css';
import '../../css/p/ptlqdbcdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qww-eqbwc"/><path class="f45djb06t"/><path class="i2p61i-lw"/><path class="ptlqdbcdu"/></g>`,
		"fallback": "fmicon:ftx-token-ftt-broken",
	});
}

export default Component;
