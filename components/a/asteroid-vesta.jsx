import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwmr7ib2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwmr7ib2s"/>`,
		"fallback": "esoteric:asteroid-vesta",
	});
}

export default Component;
