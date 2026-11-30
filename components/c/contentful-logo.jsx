import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xkbiye_2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xkbiye_2v"/>`,
		"fallback": "kineticons:contentful-logo",
	});
}

export default Component;
