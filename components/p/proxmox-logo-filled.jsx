import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-4oc3b4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e-4oc3b4r"/>`,
		"fallback": "kineticons:proxmox-logo-filled",
	});
}

export default Component;
