import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hd6v6gbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hd6v6gbpg"/>`,
		"fallback": "biskit:pentagon",
	});
}

export default Component;
