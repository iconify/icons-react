import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xh_p2ccxq.css';
import '../../css/j/jcvnmcc3d.css';
import '../../css/i/iftaugbjp.css';
import '../../css/i/i11gxhbsc.css';
import '../../css/l/llho0r9lt.css';
import '../../css/a/a-oz7lbmg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xh_p2ccxq"/><path class="jcvnmcc3d"/><path class="iftaugbjp"/><path class="i11gxhbsc"/><path class="llho0r9lt"/><path class="a-oz7lbmg"/>`,
		"fallback": "selfhst:kiosk-satellite",
	});
}

export default Component;
