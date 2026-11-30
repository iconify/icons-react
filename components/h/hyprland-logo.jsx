import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/db52zub_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="db52zub_n"/>`,
		"fallback": "kineticons:hyprland-logo",
	});
}

export default Component;
