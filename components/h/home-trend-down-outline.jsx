import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sn-vsbczf.css';
import '../../css/o/ocfsoccpm.css';
import '../../css/g/gjnm6rxuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sn-vsbczf"/><path class="ocfsoccpm"/><path class="gjnm6rxuw"/></g>`,
		"fallback": "fmicon:home-trend-down-outline",
	});
}

export default Component;
