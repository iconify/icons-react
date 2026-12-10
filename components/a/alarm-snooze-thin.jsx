import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lwd89-b9d.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lwd89-b9d"/>`,
		"fallback": "pullo:alarm-snooze-thin",
	});
}

export default Component;
