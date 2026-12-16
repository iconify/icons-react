import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/txhwbbcmu.css';
import '../../css/p/p-3aiqf0j.css';
import '../../css/p/prd-mizgo.css';
import '../../css/i/ixncxsbyi.css';
import '../../css/l/lh_gyabxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="txhwbbcmu wm-shadow"/><path class="p-3aiqf0j"/><path class="prd-mizgo"/><path class="ixncxsbyi"/><path class="lh_gyabxg"/></g>`,
		"fallback": "withicons-retro:walkie-talkie",
	});
}

export default Component;
