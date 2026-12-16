import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vcv5ld97p.css';
import '../../css/z/z73xkcvxi.css';
import '../../css/g/g0z2gxb6k.css';
import '../../css/q/q1qw7tb5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vcv5ld97p wm-a"/><path class="wm-k z73xkcvxi"/><path class="g0z2gxb6k wm-k"/><path class="q1qw7tb5h wm-a"/></g>`,
		"fallback": "withicons:heart-pair-sketch",
	});
}

export default Component;
