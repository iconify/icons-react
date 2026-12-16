import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/frv_ezxye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="frv_ezxye"/>`,
		"fallback": "withicons:shield-ban-gloss",
	});
}

export default Component;
