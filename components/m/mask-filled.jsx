import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a4wwax2_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a4wwax2_g"/>`,
		"fallback": "tabler:mask-filled",
	});
}

export default Component;
