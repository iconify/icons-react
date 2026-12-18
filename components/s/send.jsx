import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l5xmv_n7v.css';
import '../../css/z/zgkxliaqf.css';
import '../../css/n/nio71dbjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l5xmv_n7v"/><path class="zgkxliaqf"/><path class="nio71dbjf"/></g>`,
		"fallback": "biskit:send",
	});
}

export default Component;
