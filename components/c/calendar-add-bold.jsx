import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/j/jh5_v9b2u.css';
import '../../css/g/ghxqt0b8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="jh5_v9b2u"/><path class="ghxqt0b8m"/></g>`,
		"fallback": "fmicon:calendar-add-bold",
	});
}

export default Component;
