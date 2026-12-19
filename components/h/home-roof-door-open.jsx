import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eo492bbyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eo492bbyy"/>`,
		"fallback": "qingicon:home-roof-door-open",
	});
}

export default Component;
