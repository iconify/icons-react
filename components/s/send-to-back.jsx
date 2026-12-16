import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zgj-hobtd.css';
import '../../css/v/vf1svmzac.css';
import '../../css/y/yopvtxeku.css';
import '../../css/p/ppzt3xbmt.css';
import '../../css/w/wpr09fb9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zgj-hobtd"/><path class="vf1svmzac wm-shadow"/><path class="yopvtxeku"/><path class="ppzt3xbmt"/><path class="wpr09fb9n"/></g>`,
		"fallback": "withicons-brutal:send-to-back",
	});
}

export default Component;
