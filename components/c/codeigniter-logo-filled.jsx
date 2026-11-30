import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qu0ppdbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qu0ppdbqn"/>`,
		"fallback": "kineticons:codeigniter-logo-filled",
	});
}

export default Component;
