import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnp0__sph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnp0__sph"/>`,
		"fallback": "kineticons:linux-foundation-logo-filled",
	});
}

export default Component;
