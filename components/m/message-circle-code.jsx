import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/moyyb3b3i.css';
import '../../css/r/radwjzd5a.css';
import '../../css/i/izclftb0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="moyyb3b3i"/><path class="radwjzd5a"/><path class="izclftb0c"/></g>`,
		"fallback": "matita:message-circle-code",
	});
}

export default Component;
