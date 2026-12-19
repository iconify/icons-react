import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gwxz1lori.css';
import '../../css/h/hlmxu9biy.css';
import '../../css/m/m1jvbd4dm.css';
import '../../css/r/robp5cbjm.css';
import '../../css/c/c8ufsubmu.css';
import '../../css/x/xt0_9rqoa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="gwxz1lori"/><path class="hlmxu9biy"/><path class="m1jvbd4dm"/><path class="robp5cbjm"/><path class="c8ufsubmu"/><path class="xt0_9rqoa"/></g>`,
		"fallback": "fmicon:finger-scan-broken",
	});
}

export default Component;
