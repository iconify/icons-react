import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tyzhd2b9o.css';
import '../../css/v/vcgi5yb7x.css';
import '../../css/h/hn7udwb4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tyzhd2b9o"/><path class="vcgi5yb7x"/><path class="hn7udwb4m"/></g>`,
		"fallback": "fmicon:clock-bold",
	});
}

export default Component;
