import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b0z_7v6dv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b0z_7v6dv"/>`,
		"fallback": "kineticons:longhorn-logo-filled",
	});
}

export default Component;
