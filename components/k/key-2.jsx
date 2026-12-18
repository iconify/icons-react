import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e2nw1nb8z.css';
import '../../css/z/z_ze1cwut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e2nw1nb8z"/><path class="z_ze1cwut"/></g>`,
		"fallback": "biskit:key-2",
	});
}

export default Component;
