import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ard-ghc7q.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ard-ghc7q"/>`,
		"fallback": "devicon-plain:fediverse",
	});
}

export default Component;
