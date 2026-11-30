import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afl_o7bat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afl_o7bat"/>`,
		"fallback": "kineticons:digitalocean-logo-filled",
	});
}

export default Component;
