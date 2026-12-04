import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lb7wf189l.css';
import '../../css/l/lnnjb1z2l.css';
import '../../css/p/pxoy52b4l.css';
import '../../css/i/ibouvp_0m.css';
import '../../css/m/mrsjaactx.css';
import '../../css/r/r-2xpi3xs.css';
import '../../css/c/crum3rwqg.css';

const viewBox = {"width":1024,"height":1024};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGVCBOycTS" x1="1" x2="0" y1="0" y2="1"><stop offset="0" class="lb7wf189l"/><stop offset="1" class="lnnjb1z2l"/></linearGradient><linearGradient id="SVG3P7gwbJB" x1=".85" x2=".15" y1="0" y2="1"><stop offset="0" class="pxoy52b4l"/><stop offset=".45" class="ibouvp_0m"/><stop offset="1" class="mrsjaactx"/></linearGradient></defs><rect fill="url(#SVGVCBOycTS)" class="r-2xpi3xs"/><path fill="url(#SVG3P7gwbJB)" transform="translate(852.063 163.875)" class="crum3rwqg"/>`,
		"fallback": "thesvg-color:nereo",
	});
}

export default Component;
