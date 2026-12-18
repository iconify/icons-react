import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/t/toxp_4b8s.css';
import '../../css/y/yz-a_7brb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="toxp_4b8s"/><path class="yz-a_7brb"/></g>`,
		"fallback": "biskit:double-chevron-left-circle",
	});
}

export default Component;
