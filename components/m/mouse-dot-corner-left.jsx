import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/muis5nm3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="muis5nm3f"/>`,
		"fallback": "qingicon:mouse-dot-corner-left",
	});
}

export default Component;
