import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hodyelmpx.css';
import '../../css/f/fwxaodbab.css';
import '../../css/w/w4p1xlb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hodyelmpx"/><path class="fwxaodbab"/><path class="w4p1xlb-t"/></g>`,
		"fallback": "biskit:upload",
	});
}

export default Component;
