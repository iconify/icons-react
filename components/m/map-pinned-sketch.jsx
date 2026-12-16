import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/as33p369p.css';
import '../../css/i/ii5tkpb4a.css';
import '../../css/y/yrp7xbbab.css';
import '../../css/a/ant779bbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="as33p369p"/><path class="ii5tkpb4a wm-k"/><path class="wm-k yrp7xbbab"/><path class="ant779bbo wm-a"/></g>`,
		"fallback": "withicons:map-pinned-sketch",
	});
}

export default Component;
