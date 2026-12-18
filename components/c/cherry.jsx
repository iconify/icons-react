import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ma_4u8mgr.css';
import '../../css/q/qpsrqw02e.css';
import '../../css/d/dzrnw42_k.css';
import '../../css/y/yz4zohens.css';
import '../../css/s/s2-z6prps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ma_4u8mgr"/><path class="qpsrqw02e"/><path class="dzrnw42_k"/><path class="yz4zohens"/><path class="s2-z6prps"/></g>`,
		"fallback": "biskit:cherry",
	});
}

export default Component;
