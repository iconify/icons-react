import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cyg6gtbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cyg6gtbls"/>`,
		"fallback": "kineticons:wgpu-logo-filled",
	});
}

export default Component;
