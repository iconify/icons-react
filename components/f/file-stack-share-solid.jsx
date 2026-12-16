import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qsf35obzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qsf35obzz"/>`,
		"fallback": "iconaut:file-stack-share-solid",
	});
}

export default Component;
