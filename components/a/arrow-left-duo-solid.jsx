import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-mvzirfp.css';
import '../../css/a/ag8m3b2ki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-mvzirfp"/><path class="ag8m3b2ki"/>`,
		"fallback": "pikaicons:arrow-left-duo-solid",
	});
}

export default Component;
