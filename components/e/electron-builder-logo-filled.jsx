import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jsg6hiv_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jsg6hiv_b"/>`,
		"fallback": "kineticons:electron-builder-logo-filled",
	});
}

export default Component;
