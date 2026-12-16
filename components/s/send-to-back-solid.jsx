import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/zhysjcb6v.css';
import '../../css/y/yzsk9ob1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="zhysjcb6v"/><path class="wm-a yzsk9ob1f"/></g>`,
		"fallback": "withicons:send-to-back-solid",
	});
}

export default Component;
