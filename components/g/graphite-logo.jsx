import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubg4sd-lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubg4sd-lw"/>`,
		"fallback": "kineticons:graphite-logo",
	});
}

export default Component;
