import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/w/wbmev4rws.css';
import '../../css/c/cofqi8b4z.css';
import '../../css/d/dj_4rou9j.css';
import '../../css/x/xef8ws-5m.css';
import '../../css/h/hzlenybtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="wbmev4rws"/><path class="cofqi8b4z"/><path class="dj_4rou9j"/><path class="xef8ws-5m"/><path class="hzlenybtg"/></g>`,
		"fallback": "fmicon:element-equal-broken",
	});
}

export default Component;
