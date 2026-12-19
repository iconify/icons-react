import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rpqh29l1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rpqh29l1o"/>`,
		"fallback": "qingicon:shield-pound",
	});
}

export default Component;
