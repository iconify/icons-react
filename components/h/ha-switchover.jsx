import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgny-gb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgny-gb2b"/>`,
		"fallback": "qingicon:ha-switchover",
	});
}

export default Component;
