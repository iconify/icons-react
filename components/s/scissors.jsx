import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlbeb5b0i.css';
import '../../css/p/pfpsskb4t.css';
import '../../css/q/q2s2lqiry.css';
import '../../css/e/eyl3xxblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dlbeb5b0i"/><path class="pfpsskb4t"/><path class="q2s2lqiry"/><path class="eyl3xxblr"/></g>`,
		"fallback": "biskit:scissors",
	});
}

export default Component;
