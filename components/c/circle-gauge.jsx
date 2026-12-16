import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_75g_6df.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x_75g_6df"/>`,
		"fallback": "hugeicons:circle-gauge",
	});
}

export default Component;
