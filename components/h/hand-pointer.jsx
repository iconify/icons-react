import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tfn7ebc4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tfn7ebc4t"/>`,
		"fallback": "qingicon:hand-pointer",
	});
}

export default Component;
