import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jlpnu3biu.css';
import '../../css/i/i1olzkbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jlpnu3biu"/><path class="i1olzkbgu"/>`,
		"fallback": "pikaicons:dribbble-duo-stroke",
	});
}

export default Component;
