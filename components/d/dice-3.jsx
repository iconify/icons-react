import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbkgglb2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sbkgglb2t"/>`,
		"fallback": "qingicon:dice-3",
	});
}

export default Component;
