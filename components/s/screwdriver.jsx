import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ap2i5ccbr.css';
import '../../css/b/b1kxq6y2s.css';
import '../../css/w/washhhbtm.css';
import '../../css/x/xffo-f8fb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ap2i5ccbr"/><path class="b1kxq6y2s"/><path class="washhhbtm"/><path class="xffo-f8fb"/></g>`,
		"fallback": "biskit:screwdriver",
	});
}

export default Component;
