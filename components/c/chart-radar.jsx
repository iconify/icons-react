import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qk8basb2u.css';
import '../../css/y/y6ay-njsh.css';
import '../../css/d/d8wvj0oim.css';
import '../../css/n/nfan3tboo.css';
import '../../css/o/o1_88-b8p.css';
import '../../css/i/ihlsxhbem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qk8basb2u wm-shadow"/><path class="y6ay-njsh"/><path class="d8wvj0oim"/><path class="nfan3tboo"/><path class="o1_88-b8p"/><path class="ihlsxhbem"/></g>`,
		"fallback": "withicons-retro:chart-radar",
	});
}

export default Component;
