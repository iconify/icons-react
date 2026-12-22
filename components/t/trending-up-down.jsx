import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ol2arjwsj.css';
import '../../css/u/uw5yukdbg.css';
import '../../css/w/wxgowpbij.css';
import '../../css/v/vhyom3b_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ol2arjwsj"/><path class="uw5yukdbg"/><path class="wxgowpbij"/><path class="vhyom3b_m"/></g>`,
		"fallback": "matita:trending-up-down",
	});
}

export default Component;
