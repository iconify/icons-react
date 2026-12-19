import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl55fwhra.css';
import '../../css/e/evi-u0mjb.css';
import '../../css/t/tcqwhub9u.css';
import '../../css/e/efe4r7myc.css';
import '../../css/j/j2yjfnjgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xl55fwhra"/><path class="evi-u0mjb"/><path class="tcqwhub9u"/><path class="efe4r7myc"/><path class="j2yjfnjgd"/></g>`,
		"fallback": "fmicon:airdrop-broken",
	});
}

export default Component;
