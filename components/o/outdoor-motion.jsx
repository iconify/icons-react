import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn64p-k1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xn64p-k1l"/>`,
		"fallback": "cbi:outdoor-motion",
	});
}

export default Component;
