import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/umcudtv4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="umcudtv4k"/>`,
		"fallback": "qingicon:recurrent-neural-network",
	});
}

export default Component;
