import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kfhwi5bcu.css';
import '../../css/l/le_a11bwm.css';
import '../../css/t/t75gebmvb.css';
import '../../css/v/vaf3ib1pa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kfhwi5bcu"/><path class="le_a11bwm"/><path class="t75gebmvb"/><path class="vaf3ib1pa"/></g>`,
		"fallback": "kineticons:ungroup-filled",
	});
}

export default Component;
