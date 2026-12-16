import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n51xd45ni.css';
import '../../css/o/o-o3s5bjo.css';
import '../../css/z/zf259la7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n51xd45ni wm-k"/><path class="o-o3s5bjo wm-k"/><path class="wm-a zf259la7w"/></g>`,
		"fallback": "withicons:pear",
	});
}

export default Component;
