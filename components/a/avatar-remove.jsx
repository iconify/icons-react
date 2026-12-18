import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2xvarblk.css';
import '../../css/i/i4fsguqcd.css';
import '../../css/e/e3jrpbb0k.css';
import '../../css/z/zfpylgbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w2xvarblk"/><path class="i4fsguqcd"/><path class="e3jrpbb0k"/><path class="zfpylgbcs"/></g>`,
		"fallback": "biskit:avatar-remove",
	});
}

export default Component;
