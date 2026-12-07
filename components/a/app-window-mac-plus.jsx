import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/ht8i-2ban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ht8i-2ban"/>`,
		"fallback": "vadivam:app-window-mac-plus",
	});
}

export default Component;
