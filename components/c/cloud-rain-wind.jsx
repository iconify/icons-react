import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fvkh_ubjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fvkh_ubjy"/>`,
		"fallback": "vadivam:cloud-rain-wind",
	});
}

export default Component;
