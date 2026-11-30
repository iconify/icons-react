import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wtk350vmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wtk350vmc"/>`,
		"fallback": "kineticons:keploy-logo",
	});
}

export default Component;
