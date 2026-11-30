import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r0vgt4upi.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/o/ogahqnwjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r0vgt4upi"/><path class="ot8yzyb7e"/><path class="ogahqnwjw"/></g>`,
		"fallback": "kineticons:book-user",
	});
}

export default Component;
