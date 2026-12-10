import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mtzm61bpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mtzm61bpp"/>`,
		"fallback": "tabler:brand-stability-ai",
	});
}

export default Component;
