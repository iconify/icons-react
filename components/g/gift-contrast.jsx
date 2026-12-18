import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y0a497b-u.css';
import '../../css/x/xi1ru2bva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y0a497b-u"/><path class="xi1ru2bva"/>`,
		"fallback": "pikaicons:gift-contrast",
	});
}

export default Component;
