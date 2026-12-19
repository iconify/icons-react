import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpfo6nb3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vpfo6nb3l"/>`,
		"fallback": "qingicon:char-almost-equal",
	});
}

export default Component;
