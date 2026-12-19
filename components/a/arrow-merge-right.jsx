import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gzq766q2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gzq766q2k"/>`,
		"fallback": "qingicon:arrow-merge-right",
	});
}

export default Component;
