import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s2d72gbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s2d72gbtv"/>`,
		"fallback": "qingicon:tennisball",
	});
}

export default Component;
