import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q4uyof01i.css';
import '../../css/c/cg7h1gb8u.css';
import '../../css/q/qxjtcybko.css';
import '../../css/m/mhut44cuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="q4uyof01i wm-k"/><path class="cg7h1gb8u wm-a"/><path class="qxjtcybko wm-k"/><path class="mhut44cuc wm-a"/></g>`,
		"fallback": "withicons:undo-2-sketch",
	});
}

export default Component;
