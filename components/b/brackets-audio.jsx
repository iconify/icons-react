import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqi21bcuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqi21bcuk"/>`,
		"fallback": "qingicon:brackets-audio",
	});
}

export default Component;
