import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h6bp32b8u.css';
import '../../css/l/l3vho10-v.css';
import '../../css/q/q-_zpab-o.css';
import '../../css/i/io9edtitl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="h6bp32b8u wm-shadow"/><path class="l3vho10-v"/><path class="q-_zpab-o"/><path class="io9edtitl"/></g>`,
		"fallback": "withicons-retro:baggage-claim",
	});
}

export default Component;
