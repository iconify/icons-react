import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nt8vb9bxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nt8vb9bxx"/>`,
		"fallback": "qingicon:file-axis-3d",
	});
}

export default Component;
