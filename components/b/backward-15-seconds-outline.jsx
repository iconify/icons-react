import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f6exyg_km.css';
import '../../css/s/sfgq-giep.css';
import '../../css/g/gfft9cblb.css';
import '../../css/o/o7o-o5rxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f6exyg_km"/><path class="sfgq-giep"/><path class="gfft9cblb"/><path class="o7o-o5rxs"/></g>`,
		"fallback": "fmicon:backward-15-seconds-outline",
	});
}

export default Component;
