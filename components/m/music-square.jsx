import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/q/qzecz2u1u.css';
import '../../css/p/pf2vhcbyc.css';
import '../../css/i/im20-dciw.css';
import '../../css/i/ii2n4rbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2cmpqgbf"/><path class="qzecz2u1u"/><path class="pf2vhcbyc"/><path class="im20-dciw"/><path class="ii2n4rbpz"/></g>`,
		"fallback": "fmicon:music-square",
	});
}

export default Component;
