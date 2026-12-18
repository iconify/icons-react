import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w7keaqdxh.css';
import '../../css/j/j5zcm8n7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w7keaqdxh"/><path class="j5zcm8n7u"/></g>`,
		"fallback": "biskit:vr-headset",
	});
}

export default Component;
