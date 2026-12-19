import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mc8q-cc4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mc8q-cc4i"/>`,
		"fallback": "qingicon:rewind",
	});
}

export default Component;
