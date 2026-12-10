import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/m1xbfebow.css';
import '../../css/y/yt2tk5but.css';
import '../../css/f/f9z2reb0v.css';
import '../../css/t/tuxmank3a.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="m1xbfebow"/><path class="yt2tk5but"/><path class="f9z2reb0v"/><path class="tuxmank3a"/></g>`,
		"fallback": "flag:jm-4x3",
	});
}

export default Component;
