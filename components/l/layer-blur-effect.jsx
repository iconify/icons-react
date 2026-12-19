import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dx0zgtbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dx0zgtbxs"/>`,
		"fallback": "qingicon:layer-blur-effect",
	});
}

export default Component;
