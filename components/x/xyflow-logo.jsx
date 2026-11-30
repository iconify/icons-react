import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sdi_boe4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sdi_boe4k"/>`,
		"fallback": "kineticons:xyflow-logo",
	});
}

export default Component;
