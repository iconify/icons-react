import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dniti_plu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dniti_plu"/>`,
		"fallback": "siunta:price-tag",
	});
}

export default Component;
