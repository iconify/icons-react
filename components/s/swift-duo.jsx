import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ev5oft_ks.css';
import '../../css/f/f0k069-_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ev5oft_ks secondary"/><path class="f0k069-_f primary"/>`,
		"fallback": "iconaut:swift-duo",
	});
}

export default Component;
