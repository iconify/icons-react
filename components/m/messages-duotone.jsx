import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sw3u77b9v.css';
import '../../css/c/c9wfd5j8z.css';
import '../../css/v/vpale2boj.css';
import '../../css/s/sojaubb9l.css';
import '../../css/g/g7tjr3bjw.css';
import '../../css/q/qe0d0jbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sw3u77b9v"/><path class="c9wfd5j8z"/><path class="vpale2boj"/></g><path class="sojaubb9l"/><path class="g7tjr3bjw"/><path class="qe0d0jbqj"/></g>`,
		"fallback": "fmicon:messages-duotone",
	});
}

export default Component;
