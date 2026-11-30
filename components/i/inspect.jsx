import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/riira9pvx.css';
import '../../css/m/mqr7uytzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="riira9pvx"/><path class="mqr7uytzb"/></g>`,
		"fallback": "kineticons:inspect",
	});
}

export default Component;
