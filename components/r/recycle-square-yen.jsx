import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mk961br4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mk961br4e"/>`,
		"fallback": "qingicon:recycle-square-yen",
	});
}

export default Component;
