import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cpc0wnblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cpc0wnblm"/>`,
		"fallback": "kineticons:clerk-logo",
	});
}

export default Component;
