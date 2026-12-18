import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxxtk056v.css';
import '../../css/z/zkkmjm0ev.css';
import '../../css/y/y0btbbciq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hxxtk056v"/><path class="zkkmjm0ev"/><path class="y0btbbciq"/></g>`,
		"fallback": "biskit:clipboard-import",
	});
}

export default Component;
