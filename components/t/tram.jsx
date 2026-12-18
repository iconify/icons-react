import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcx6hbb0z.css';
import '../../css/c/cmmcj8bon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jcx6hbb0z"/><path class="cmmcj8bon"/></g>`,
		"fallback": "biskit:tram",
	});
}

export default Component;
