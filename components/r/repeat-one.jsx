import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vl5qo5b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vl5qo5b6w"/>`,
		"fallback": "qingicon:repeat-one",
	});
}

export default Component;
