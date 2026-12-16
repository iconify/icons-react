import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/kcepxytap.css';
import '../../css/z/z__z4utag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="kcepxytap"/><path class="wm-a z__z4utag"/></g>`,
		"fallback": "withicons:snail-solid",
	});
}

export default Component;
