import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wxjqbz5xq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wxjqbz5xq"/>`,
		"fallback": "tabler:pentagon-x-filled",
	});
}

export default Component;
