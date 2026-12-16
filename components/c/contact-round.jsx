import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zml_12xeh.css';
import '../../css/w/w41lunb1x.css';
import '../../css/c/cx0ubjbvd.css';
import '../../css/z/zeym78cle.css';
import '../../css/z/zaom8e59j.css';
import '../../css/l/lpnc8v3lz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zml_12xeh"/><path class="w41lunb1x"/><path class="cx0ubjbvd"/><path class="zeym78cle"/><path class="zaom8e59j"/><path class="lpnc8v3lz"/></g>`,
		"fallback": "withicons-retro:contact-round",
	});
}

export default Component;
