import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lypa_wblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lypa_wblz"/>`,
		"fallback": "vadivam:align-end-vertical",
	});
}

export default Component;
