import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w8s5smbbx.css';
import '../../css/y/y4f5cjt7t.css';
import '../../css/z/zll8bccxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w8s5smbbx"/><path class="y4f5cjt7t"/><path class="zll8bccxy"/><path class="w8s5smbbx"/><path class="y4f5cjt7t"/><path class="zll8bccxy"/></g>`,
		"fallback": "kineticons:layout-panel-left-duotone",
	});
}

export default Component;
