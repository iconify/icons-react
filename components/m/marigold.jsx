import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/maij0ac9p.css';
import '../../css/d/d51oq3brf.css';
import '../../css/s/spxfuabui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="maij0ac9p wm-k"/><path class="d51oq3brf wm-a"/><circle class="spxfuabui wm-a"/></g>`,
		"fallback": "withicons:marigold",
	});
}

export default Component;
