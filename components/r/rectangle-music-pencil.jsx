import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ga0pn2tgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ga0pn2tgk"/>`,
		"fallback": "qingicon:rectangle-music-pencil",
	});
}

export default Component;
