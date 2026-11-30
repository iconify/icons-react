import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1j2o2yfp.css';
import '../../css/b/bbvp-pb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l1j2o2yfp"/><path class="bbvp-pb-f"/></g>`,
		"fallback": "kineticons:flag-triangle-right-duotone",
	});
}

export default Component;
