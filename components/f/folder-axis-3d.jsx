import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wwa6rvbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wwa6rvbsz"/>`,
		"fallback": "qingicon:folder-axis-3d",
	});
}

export default Component;
