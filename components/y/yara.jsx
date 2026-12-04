import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/du5ws7azq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="du5ws7azq"/>`,
		"fallback": "thesvg:yara",
	});
}

export default Component;
