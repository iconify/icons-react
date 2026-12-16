import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldxigibfb.css';
import '../../css/i/ikh2u2ixj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldxigibfb wm-k"/><path class="ikh2u2ixj wm-k"/>`,
		"fallback": "withicons-bauhaus:hand",
	});
}

export default Component;
