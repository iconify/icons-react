import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/thfjl4bed.css';
import '../../css/b/bkl55ky-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="thfjl4bed"/><path class="bkl55ky-a"/>`,
		"fallback": "pikaicons:chevron-up-contrast",
	});
}

export default Component;
