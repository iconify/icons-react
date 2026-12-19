import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ropefl7ex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ropefl7ex"/>`,
		"fallback": "qingicon:refresh-key",
	});
}

export default Component;
