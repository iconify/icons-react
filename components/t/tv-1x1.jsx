import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ph7ywgniq.css';
import '../../css/z/z88z2j96m.css';
import '../../css/q/qrfyc6bed.css';
import '../../css/z/zxtzfcbwu.css';
import '../../css/j/jc8mxr8ul.css';
import '../../css/p/p5iiwl7lj.css';
import '../../css/h/hkd5473sr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ph7ywgniq"/><path class="z88z2j96m"/><path class="qrfyc6bed"/><path class="zxtzfcbwu"/><path class="jc8mxr8ul"/><path class="p5iiwl7lj"/><path class="hkd5473sr"/>`,
		"fallback": "flag:tv-1x1",
	});
}

export default Component;
