import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pm1ejrbhe.css';
import '../../css/j/jdftr3bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pm1ejrbhe"/><path class="jdftr3bif"/></g>`,
		"fallback": "biskit:flip-horizontal",
	});
}

export default Component;
