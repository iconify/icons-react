import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zm_r_egla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zm_r_egla"/>`,
		"fallback": "qingicon:banknote-simple",
	});
}

export default Component;
