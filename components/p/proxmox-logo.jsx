import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uitv1cbva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uitv1cbva"/>`,
		"fallback": "kineticons:proxmox-logo",
	});
}

export default Component;
