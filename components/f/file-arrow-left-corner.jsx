import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sslsjyb6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sslsjyb6o"/>`,
		"fallback": "qingicon:file-arrow-left-corner",
	});
}

export default Component;
