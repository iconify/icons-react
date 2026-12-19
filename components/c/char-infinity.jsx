import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c4zlp4hzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c4zlp4hzc"/>`,
		"fallback": "qingicon:char-infinity",
	});
}

export default Component;
