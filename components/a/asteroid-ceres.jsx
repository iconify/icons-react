import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqb5ei89x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqb5ei89x"/>`,
		"fallback": "esoteric:asteroid-ceres",
	});
}

export default Component;
