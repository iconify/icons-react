import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/j/jh_wpfbhn.css';
import '../../css/p/pvb41rwfz.css';
import '../../css/y/ysict8iko.css';
import '../../css/i/id0dfrbba.css';
import '../../css/n/n1832hi7n.css';
import '../../css/v/vtjtxkfit.css';
import '../../css/g/grq421b8z.css';
import '../../css/x/xmg750biz.css';
import '../../css/d/dhs2q0bkh.css';
import '../../css/f/fn5pze5kt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="jh_wpfbhn"/><path class="pvb41rwfz"/><path class="ysict8iko"/><path class="id0dfrbba"/><path class="n1832hi7n"/><path class="vtjtxkfit"/><path class="grq421b8z"/><path class="xmg750biz"/><path class="dhs2q0bkh"/><path class="fn5pze5kt"/></g>`,
		"fallback": "biskit:qr-code",
	});
}

export default Component;
