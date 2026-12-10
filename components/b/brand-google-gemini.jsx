import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qhusheb8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qhusheb8u"/>`,
		"fallback": "tabler:brand-google-gemini",
	});
}

export default Component;
