import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dc8cocc-b.css';
import '../../css/y/yqghi_b_r.css';
import '../../css/p/pe_x5gbal.css';
import '../../css/d/dqsxt3vul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dc8cocc-b"/><path class="yqghi_b_r"/><path class="pe_x5gbal"/><path class="dqsxt3vul"/></g>`,
		"fallback": "biskit:widget",
	});
}

export default Component;
