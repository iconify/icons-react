import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oj-6zdbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oj-6zdbpp"/>`,
		"fallback": "qingicon:shield-euro",
	});
}

export default Component;
