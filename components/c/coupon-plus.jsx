import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mq9b12ypb.css';
import '../../css/b/bqx8eybot.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mq9b12ypb"/><line x1="14.5" x2="9.5" y1="8" y2="16"/><circle class="bqx8eybot"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:coupon-plus",
	});
}

export default Component;
