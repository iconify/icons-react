import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k43y7ufbx.css';
import '../../css/g/guvhqpbuj.css';
import '../../css/z/zmlzw0nov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k43y7ufbx"/><path class="guvhqpbuj"/><path class="zmlzw0nov"/></g>`,
		"fallback": "fmicon:speedometer-bulk",
	});
}

export default Component;
