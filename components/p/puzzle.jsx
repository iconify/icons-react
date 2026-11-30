import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s_cu7q-8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s_cu7q-8b"/>`,
		"fallback": "kineticons:puzzle",
	});
}

export default Component;
