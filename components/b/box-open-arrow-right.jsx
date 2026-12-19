import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t9fv38bjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t9fv38bjv"/>`,
		"fallback": "qingicon:box-open-arrow-right",
	});
}

export default Component;
