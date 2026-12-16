import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vu9rmqb3b.css';
import '../../css/d/d565nc_nz.css';
import '../../css/f/fffzygblu.css';
import '../../css/x/x5shggybe.css';
import '../../css/k/k5954e39z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vu9rmqb3b wm-k"/><path class="d565nc_nz wm-k"/><path class="fffzygblu wm-k"/><path class="wm-k x5shggybe"/><path class="k5954e39z wm-k"/>`,
		"fallback": "withicons-bauhaus:stocking",
	});
}

export default Component;
