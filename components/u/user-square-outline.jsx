import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/na4q1eu6t.css';
import '../../css/x/xs7v6bcbh.css';
import '../../css/n/n7jebibmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="na4q1eu6t"/><path class="xs7v6bcbh"/><path class="n7jebibmz"/></g>`,
		"fallback": "fmicon:user-square-outline",
	});
}

export default Component;
