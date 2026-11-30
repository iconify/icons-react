import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l536ywbba.css';
import '../../css/z/z5_ifhuzf.css';
import '../../css/x/xmffibc1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l536ywbba"/><path class="z5_ifhuzf"/><path class="xmffibc1b"/></g>`,
		"fallback": "kineticons:iv-bag",
	});
}

export default Component;
