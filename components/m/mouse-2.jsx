import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mlm4jqb6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mlm4jqb6j"/>`,
		"fallback": "qingicon:mouse-2",
	});
}

export default Component;
