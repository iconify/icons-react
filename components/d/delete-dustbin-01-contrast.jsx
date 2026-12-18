import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/ql0ky36md.css';
import '../../css/c/cr5-4qbnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ql0ky36md"/><path class="cr5-4qbnm"/>`,
		"fallback": "pikaicons:delete-dustbin-01-contrast",
	});
}

export default Component;
