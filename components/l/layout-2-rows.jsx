import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vzn4vkkbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vzn4vkkbq"/>`,
		"fallback": "qingicon:layout-2-rows",
	});
}

export default Component;
