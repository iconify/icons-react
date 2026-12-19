import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjod3vb_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjod3vb_p"/>`,
		"fallback": "qingicon:user-3",
	});
}

export default Component;
