import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cvkh0z8gq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cvkh0z8gq"/>`,
		"fallback": "kineticons:julia-logo-filled",
	});
}

export default Component;
