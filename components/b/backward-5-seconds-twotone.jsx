import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe2c13y2h.css';
import '../../css/t/tk4h36tad.css';
import '../../css/i/i7y2axrpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qe2c13y2h"/><path class="tk4h36tad"/><path class="i7y2axrpn"/></g>`,
		"fallback": "fmicon:backward-5-seconds-twotone",
	});
}

export default Component;
