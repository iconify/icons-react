import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ytq_hkbhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ytq_hkbhs"/>`,
		"fallback": "withicons:peach-solid",
	});
}

export default Component;
