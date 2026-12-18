import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhp4fwb0v.css';
import '../../css/y/y275vkb_x.css';
import '../../css/t/t4vnuwbwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="14" x2="5" y1="5" y2="19"/><circle class="xhp4fwb0v"/><circle class="y275vkb_x"/><line x1="19" x2="19" y1="20" y2="4.5"/><path class="t4vnuwbwz"/></g>`,
		"fallback": "nodo:interest-rate",
	});
}

export default Component;
