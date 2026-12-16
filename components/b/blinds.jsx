import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rvu4zabtl.css';
import '../../css/n/n2_dd9m5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rvu4zabtl"/><path class="n2_dd9m5x wm-a"/></g>`,
		"fallback": "withicons:blinds",
	});
}

export default Component;
