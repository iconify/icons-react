import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmf4x9dex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmf4x9dex"/>`,
		"fallback": "qingicon:collapse-arrows-diagonal",
	});
}

export default Component;
