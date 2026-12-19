import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/ks7h6h1mk.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/id1ey5b1a.css';
import '../../css/m/mtcbmcb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ks7h6h1mk"/><g class="n52mgrb1s"><path class="id1ey5b1a"/><path class="mtcbmcb5q"/></g></g>`,
		"fallback": "fmicon:like-shapes-twotone",
	});
}

export default Component;
