import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uv9xfpd7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uv9xfpd7k"/>`,
		"fallback": "biskit:chevron-left",
	});
}

export default Component;
