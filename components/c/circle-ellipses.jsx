import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/td8-5ebwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="td8-5ebwe"/>`,
		"fallback": "qingicon:circle-ellipses",
	});
}

export default Component;
