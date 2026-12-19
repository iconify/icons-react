import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7auaob-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7auaob-z"/>`,
		"fallback": "qingicon:dice-1",
	});
}

export default Component;
