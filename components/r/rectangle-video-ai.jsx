import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qblj-89nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qblj-89nu"/>`,
		"fallback": "qingicon:rectangle-video-ai",
	});
}

export default Component;
