import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/an8crhbox.css';
import '../../css/u/u0_w11f4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="an8crhbox"/><path class="u0_w11f4a"/>`,
		"fallback": "pikaicons:medicine-pill-capsule-contrast",
	});
}

export default Component;
