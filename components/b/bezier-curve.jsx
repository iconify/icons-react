import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jfxa3xbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jfxa3xbos"/>`,
		"fallback": "qingicon:bezier-curve",
	});
}

export default Component;
