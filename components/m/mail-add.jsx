import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh_9mxbcb.css';
import '../../css/p/ppjtsbbch.css';
import '../../css/a/a1u3edbow.css';
import '../../css/q/qwag-nbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nh_9mxbcb"/><path class="ppjtsbbch"/><path class="a1u3edbow"/><path class="qwag-nbfa"/></g>`,
		"fallback": "biskit:mail-add",
	});
}

export default Component;
