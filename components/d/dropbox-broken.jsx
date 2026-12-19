import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/igbf59b5u.css';
import '../../css/g/g4tzwtbrm.css';
import '../../css/x/xu92fnb9m.css';
import '../../css/v/vzf3xpydj.css';
import '../../css/n/n354ywqej.css';
import '../../css/b/bx37q88nt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="igbf59b5u"/><path class="g4tzwtbrm"/><path class="xu92fnb9m"/><path class="vzf3xpydj"/><path class="n354ywqej"/><path class="bx37q88nt"/></g>`,
		"fallback": "fmicon:dropbox-broken",
	});
}

export default Component;
