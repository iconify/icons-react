import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdsdo0bzn.css';
import '../../css/p/p3-ghccff.css';
import '../../css/z/zll8bccxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tdsdo0bzn"/><path class="p3-ghccff"/><path class="zll8bccxy"/><path class="tdsdo0bzn"/><path class="p3-ghccff"/><path class="zll8bccxy"/></g>`,
		"fallback": "kineticons:layout-panel-top-duotone",
	});
}

export default Component;
