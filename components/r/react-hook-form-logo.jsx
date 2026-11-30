import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/ji94rl0lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ji94rl0lw"/>`,
		"fallback": "kineticons:react-hook-form-logo",
	});
}

export default Component;
