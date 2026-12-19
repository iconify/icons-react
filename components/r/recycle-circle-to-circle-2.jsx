import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ymn8adchv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ymn8adchv"/>`,
		"fallback": "qingicon:recycle-circle-to-circle-2",
	});
}

export default Component;
