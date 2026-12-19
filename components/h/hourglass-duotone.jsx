import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hf46oxbcu.css';
import '../../css/i/iar8hdcel.css';
import '../../css/w/wysr42b8y.css';
import '../../css/z/zfhvl7bwy.css';
import '../../css/p/pxh9ksbqr.css';
import '../../css/n/n7s-nrogk.css';
import '../../css/c/clzk-178l.css';
import '../../css/y/y7lof4bwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hf46oxbcu"/><path class="iar8hdcel"/><path class="wysr42b8y"/><path class="zfhvl7bwy"/></g><path class="pxh9ksbqr"/><path class="n7s-nrogk"/><path class="clzk-178l"/><path class="y7lof4bwa"/></g>`,
		"fallback": "fmicon:hourglass-duotone",
	});
}

export default Component;
