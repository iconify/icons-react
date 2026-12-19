import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gj4oghbtd.css';
import '../../css/g/gj4hxzb4m.css';
import '../../css/r/raw-n8clw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gj4oghbtd"/><path class="gj4hxzb4m"/><path class="raw-n8clw"/></g>`,
		"fallback": "fmicon:tag-user-outline",
	});
}

export default Component;
