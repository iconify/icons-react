import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jqhg5ob7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jqhg5ob7j"/>`,
		"fallback": "qingicon:iot-hub",
	});
}

export default Component;
