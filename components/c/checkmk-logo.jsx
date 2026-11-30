import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nhl_0nsub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nhl_0nsub"/>`,
		"fallback": "kineticons:checkmk-logo",
	});
}

export default Component;
