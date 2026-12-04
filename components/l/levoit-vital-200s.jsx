import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tt2sb6bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tt2sb6bju"/>`,
		"fallback": "cbi:levoit-vital-200s",
	});
}

export default Component;
