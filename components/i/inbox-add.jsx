import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/m/mw5shkcub.css';
import '../../css/s/sgfw_s7za.css';
import '../../css/r/r0u7un0we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p37xhb2ss"/><path class="mw5shkcub"/><path class="sgfw_s7za"/><path class="r0u7un0we"/></g>`,
		"fallback": "biskit:inbox-add",
	});
}

export default Component;
