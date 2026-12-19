import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n6mwvmj2s.css';
import '../../css/v/vs4qjhbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n6mwvmj2s"/><path class="vs4qjhbvx"/></g>`,
		"fallback": "fmicon:brush-3-twotone",
	});
}

export default Component;
