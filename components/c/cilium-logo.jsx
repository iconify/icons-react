import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fru7y1b3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fru7y1b3d"/>`,
		"fallback": "kineticons:cilium-logo",
	});
}

export default Component;
