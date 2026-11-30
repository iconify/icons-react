import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lu731inux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lu731inux"/>`,
		"fallback": "kubai-line:shield",
	});
}

export default Component;
