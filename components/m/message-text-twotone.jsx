import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsgiclbbz.css';
import '../../css/y/y0pvo6ebn.css';
import '../../css/w/wppzehban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dsgiclbbz"/><path class="y0pvo6ebn"/><path class="wppzehban"/></g>`,
		"fallback": "fmicon:message-text-twotone",
	});
}

export default Component;
