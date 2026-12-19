import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcuc98vsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jcuc98vsf"/>`,
		"fallback": "qingicon:office",
	});
}

export default Component;
