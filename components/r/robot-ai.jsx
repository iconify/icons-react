import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zau2xuxme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zau2xuxme"/>`,
		"fallback": "tabler:robot-ai",
	});
}

export default Component;
