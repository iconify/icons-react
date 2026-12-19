import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u5fudtb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u5fudtb3p"/>`,
		"fallback": "qingicon:clock-refresh-simple",
	});
}

export default Component;
