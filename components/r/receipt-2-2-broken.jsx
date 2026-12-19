import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oiw3trb_s.css';
import '../../css/v/vamzl7b2z.css';
import '../../css/x/x-hapkezi.css';
import '../../css/m/mglveghgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oiw3trb_s"/><path class="vamzl7b2z"/><path class="x-hapkezi"/><path class="mglveghgd"/></g>`,
		"fallback": "fmicon:receipt-2-2-broken",
	});
}

export default Component;
