import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hq50c9upk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hq50c9upk"/>`,
		"fallback": "withicons:snowboard-gloss",
	});
}

export default Component;
