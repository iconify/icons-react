import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ummrpi3_i.css';
import '../../css/g/gwe_ebcgl.css';
import '../../css/v/vozcesjlh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ummrpi3_i"/><path class="gwe_ebcgl"/><path class="vozcesjlh"/></g>`,
		"fallback": "fmicon:wing-wing-bulk",
	});
}

export default Component;
