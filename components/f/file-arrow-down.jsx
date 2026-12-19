import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isl0nkb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isl0nkb3d"/>`,
		"fallback": "qingicon:file-arrow-down",
	});
}

export default Component;
