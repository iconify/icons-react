import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ii0d2nxmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ii0d2nxmv"/>`,
		"fallback": "kineticons:wgpu-logo",
	});
}

export default Component;
