import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w0coyybho.css';
import '../../css/c/clekb59to.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w0coyybho"/><path class="clekb59to"/>`,
		"fallback": "pikaicons:cloud-arrow-download-contrast",
	});
}

export default Component;
