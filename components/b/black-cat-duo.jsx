import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bry9-jg7a.css';
import '../../css/s/st5t-webl.css';
import '../../css/a/a0_vv71ul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bry9-jg7a"/><path class="st5t-webl wm-a"/><path class="a0_vv71ul"/></g>`,
		"fallback": "withicons:black-cat-duo",
	});
}

export default Component;
