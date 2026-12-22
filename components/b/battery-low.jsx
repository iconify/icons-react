import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ysiouolat.css';
import '../../css/n/nt01zwbjc.css';
import '../../css/o/o3lb5jtgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ysiouolat"/><path class="nt01zwbjc"/><path class="o3lb5jtgh"/></g>`,
		"fallback": "matita:battery-low",
	});
}

export default Component;
