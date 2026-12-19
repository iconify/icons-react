import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y3s9rhbxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y3s9rhbxd"/>`,
		"fallback": "qingicon:square-arrow-up-down-simple",
	});
}

export default Component;
