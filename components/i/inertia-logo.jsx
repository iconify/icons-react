import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pmrmoz_kp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pmrmoz_kp"/>`,
		"fallback": "kineticons:inertia-logo",
	});
}

export default Component;
