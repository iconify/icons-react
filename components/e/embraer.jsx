import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mqo37wbyg.css';

const viewBox = {"width":1760,"height":296};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mqo37wbyg"/>`,
		"fallback": "thesvg-color:embraer",
	});
}

export default Component;
