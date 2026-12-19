import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/os3go6osg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="os3go6osg"/>`,
		"fallback": "fmicon:text-underline-bold",
	});
}

export default Component;
