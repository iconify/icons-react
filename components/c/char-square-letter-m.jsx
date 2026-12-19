import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bbn7nwvdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bbn7nwvdl"/>`,
		"fallback": "qingicon:char-square-letter-m",
	});
}

export default Component;
