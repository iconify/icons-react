import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h_ced2vra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h_ced2vra"/>`,
		"fallback": "kineticons:vscodium-logo",
	});
}

export default Component;
