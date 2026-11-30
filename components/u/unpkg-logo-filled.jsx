import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/skko_acpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="skko_acpk"/>`,
		"fallback": "kineticons:unpkg-logo-filled",
	});
}

export default Component;
