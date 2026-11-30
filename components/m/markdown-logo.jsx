import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/md4jpyb0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="md4jpyb0f"/>`,
		"fallback": "kineticons:markdown-logo",
	});
}

export default Component;
