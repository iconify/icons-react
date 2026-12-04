import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ny_m8abif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ny_m8abif"/>`,
		"fallback": "lucide:send",
	});
}

export default Component;
