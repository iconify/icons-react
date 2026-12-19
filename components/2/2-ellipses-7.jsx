import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spml9tbfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="spml9tbfk"/>`,
		"fallback": "qingicon:2-ellipses-7",
	});
}

export default Component;
