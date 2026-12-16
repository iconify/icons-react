import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rw8l0-byl.css';
import '../../css/s/sdzhm2ykb.css';
import '../../css/r/r-4u4cc8s.css';
import '../../css/w/w2s83wbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rw8l0-byl"/><circle class="sdzhm2ykb"/><path class="r-4u4cc8s"/><path class="w2s83wbbz wm-a"/></g>`,
		"fallback": "withicons:fishing-rod",
	});
}

export default Component;
