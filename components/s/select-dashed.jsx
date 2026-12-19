import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q_9agf84j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q_9agf84j"/>`,
		"fallback": "qingicon:select-dashed",
	});
}

export default Component;
