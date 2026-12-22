import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ol7rc7b9x.css';
import '../../css/s/sf-xupbgf.css';
import '../../css/l/lmsal3gty.css';
import '../../css/h/hmi_4e-8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ol7rc7b9x"/><path class="sf-xupbgf"/><path class="lmsal3gty"/><path class="hmi_4e-8u"/></g>`,
		"fallback": "matita:user-search",
	});
}

export default Component;
