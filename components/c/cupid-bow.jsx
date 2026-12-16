import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/ye8ymsbgu.css';
import '../../css/w/wkpd9lb-e.css';
import '../../css/o/oh-4_nbmj.css';
import '../../css/p/pamudk8fm.css';
import '../../css/o/o3-4v1b8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow ye8ymsbgu"/><path class="wkpd9lb-e"/><path class="oh-4_nbmj wm-a"/><path class="pamudk8fm"/><path class="o3-4v1b8u wm-a"/></g>`,
		"fallback": "withicons-retro:cupid-bow",
	});
}

export default Component;
