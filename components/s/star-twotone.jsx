import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s50zpsb6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s50zpsb6x"/>`,
		"fallback": "fmicon:star-twotone",
	});
}

export default Component;
