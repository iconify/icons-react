import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xpndf-btz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xpndf-btz"/>`,
		"fallback": "tabler:brand-midjourney",
	});
}

export default Component;
