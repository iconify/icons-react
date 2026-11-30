import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c-5k4yx6m.css';
import '../../css/k/k7m9xgq5r.css';
import '../../css/i/iw2gbe58j.css';
import '../../css/o/oqdxdpjwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c-5k4yx6m"/><path class="k7m9xgq5r"/><path class="iw2gbe58j"/><path class="oqdxdpjwb"/></g>`,
		"fallback": "kineticons:move-down-left-duotone",
	});
}

export default Component;
