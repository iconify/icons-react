import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rax28z19p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rax28z19p"/>`,
		"fallback": "kineticons:a-frame-logo",
	});
}

export default Component;
