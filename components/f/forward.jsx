import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l2mnupb0o.css';
import '../../css/h/hveomq4qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l2mnupb0o"/><path class="hveomq4qs"/></g>`,
		"fallback": "biskit:forward",
	});
}

export default Component;
