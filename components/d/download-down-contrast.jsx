import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-t-1rwgu.css';
import '../../css/w/w0wwoqbpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-t-1rwgu"/><path class="w0wwoqbpq"/>`,
		"fallback": "pikaicons:download-down-contrast",
	});
}

export default Component;
