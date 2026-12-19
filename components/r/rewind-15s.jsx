import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gj6fp1_sy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gj6fp1_sy"/>`,
		"fallback": "qingicon:rewind-15s",
	});
}

export default Component;
