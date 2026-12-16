import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5lj-43kf.css';
import '../../css/k/k5em_ozfq.css';
import '../../css/o/odxlq8bmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r5lj-43kf wm-k"/><path class="k5em_ozfq wm-a"/><path class="odxlq8bmc wm-a"/></g>`,
		"fallback": "withicons:toran",
	});
}

export default Component;
