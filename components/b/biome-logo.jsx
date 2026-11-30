import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mz4rcmb4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mz4rcmb4m"/>`,
		"fallback": "kineticons:biome-logo",
	});
}

export default Component;
