import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhvf3641p.css';
import '../../css/b/bmc18_9-b.css';
import '../../css/w/wpw_hx-nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhvf3641p"/><path class="bmc18_9-b"/><path class="wpw_hx-nb"/></g>`,
		"fallback": "biskit:shield-remove",
	});
}

export default Component;
