import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xcps8vuzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xcps8vuzd"/>`,
		"fallback": "siunta:cold-chain",
	});
}

export default Component;
