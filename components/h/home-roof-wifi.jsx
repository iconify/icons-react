import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gbe8bbbww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gbe8bbbww"/>`,
		"fallback": "qingicon:home-roof-wifi",
	});
}

export default Component;
