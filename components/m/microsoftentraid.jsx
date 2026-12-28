import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/izbp5ibgn.css';
import '../../css/w/wnfhb_byq.css';
import '../../css/y/y0oosqbxx.css';
import '../../css/x/xmspouphj.css';
import '../../css/f/f4j131lut.css';
import '../../css/e/enfzrlk_r.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="izbp5ibgn"/><path class="wnfhb_byq"/><path class="y0oosqbxx"/><path class="xmspouphj"/><path class="f4j131lut"/><path class="enfzrlk_r"/>`,
		"fallback": "devicon:microsoftentraid",
	});
}

export default Component;
