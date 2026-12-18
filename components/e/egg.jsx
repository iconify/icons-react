import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jidna6p8e.css';
import '../../css/v/vf6mdkbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jidna6p8e"/><path class="vf6mdkbix"/></g>`,
		"fallback": "biskit:egg",
	});
}

export default Component;
