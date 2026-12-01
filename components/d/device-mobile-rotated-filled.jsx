import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n8c0zcb3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n8c0zcb3a"/>`,
		"fallback": "tabler:device-mobile-rotated-filled",
	});
}

export default Component;
