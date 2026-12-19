import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtf76ccgv.css';
import '../../css/f/f20zuk91b.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/s/sqe4gwbsb.css';
import '../../css/y/yar-jxbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rtf76ccgv"/><path class="f20zuk91b"/><path class="nlfqqub6j"/><path class="v6gj7fbjk"/><path class="sqe4gwbsb"/><path class="yar-jxbna"/></g>`,
		"fallback": "fmicon:wallet-remove-broken",
	});
}

export default Component;
