import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wvokx1b-u.css';
import '../../css/p/p_of1ybbz.css';
import '../../css/s/s_ccdzhad.css';
import '../../css/n/nbzk510qm.css';
import '../../css/a/a3ff4h-nl.css';
import '../../css/e/ez1nx4bfk.css';
import '../../css/m/m6g59jmhh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wvokx1b-u"/><path class="p_of1ybbz"/><path class="s_ccdzhad"/><path class="nbzk510qm"/><path class="a3ff4h-nl"/><path class="ez1nx4bfk"/><path class="m6g59jmhh"/>`,
		"fallback": "flag:km-1x1",
	});
}

export default Component;
