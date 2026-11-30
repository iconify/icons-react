import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qmj2ss35o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qmj2ss35o"/>`,
		"fallback": "kineticons:elastic-cloud-logo-filled",
	});
}

export default Component;
