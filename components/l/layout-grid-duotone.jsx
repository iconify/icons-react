import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/y/y4f5cjt7t.css';
import '../../css/z/zll8bccxy.css';
import '../../css/p/p3-ghccff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t_v7y5b8c"/><path class="y4f5cjt7t"/><path class="zll8bccxy"/><path class="p3-ghccff"/><path class="t_v7y5b8c"/><path class="y4f5cjt7t"/><path class="zll8bccxy"/><path class="p3-ghccff"/></g>`,
		"fallback": "kineticons:layout-grid-duotone",
	});
}

export default Component;
