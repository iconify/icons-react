import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jowp4jbkt.css';
import '../../css/r/rcbxfvb_o.css';
import '../../css/y/y2dqo_ium.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jowp4jbkt"/><path class="rcbxfvb_o"/><path class="y2dqo_ium"/></g>`,
		"fallback": "matita:tablet-smartphone",
	});
}

export default Component;
