import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmjabubbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmjabubbz"/>`,
		"fallback": "kineticons:c-logo",
	});
}

export default Component;
