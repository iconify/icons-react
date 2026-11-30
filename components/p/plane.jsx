import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cjdn7hb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cjdn7hb3x"/>`,
		"fallback": "kubai-line:plane",
	});
}

export default Component;
