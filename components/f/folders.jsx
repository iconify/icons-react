import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ynxmth44v.css';
import '../../css/h/heo0ylm-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ynxmth44v"/><path class="heo0ylm-a"/></g>`,
		"fallback": "matita:folders",
	});
}

export default Component;
