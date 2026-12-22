import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s63ipxbgh.css';
import '../../css/y/yajfr6bdi.css';
import '../../css/r/r41o6_bmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s63ipxbgh"/><path class="yajfr6bdi"/><path class="r41o6_bmd"/></g>`,
		"fallback": "matita:accessibility",
	});
}

export default Component;
