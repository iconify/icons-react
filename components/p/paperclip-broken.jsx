import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1kjsdxkh.css';
import '../../css/t/tc684tkvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n1kjsdxkh"/><path class="tc684tkvh"/></g>`,
		"fallback": "fmicon:paperclip-broken",
	});
}

export default Component;
