import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ep_iw_4kk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ep_iw_4kk"/>`,
		"fallback": "selfhst:kloudkit-workspace-dark",
	});
}

export default Component;
