import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ya46bvchv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ya46bvchv"/>`,
		"fallback": "qingicon:artboard-tool",
	});
}

export default Component;
