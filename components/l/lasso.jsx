import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n40eicc2w.css';
import '../../css/v/vyx3ms34h.css';
import '../../css/z/zjdc52bxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n40eicc2w wm-k"/><circle class="vyx3ms34h wm-k"/><path class="wm-a zjdc52bxa"/></g>`,
		"fallback": "withicons:lasso",
	});
}

export default Component;
