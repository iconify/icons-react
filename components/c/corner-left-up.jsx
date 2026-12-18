import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ig3yy-brq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ig3yy-brq"/>`,
		"fallback": "kubai-line:corner-left-up",
	});
}

export default Component;
