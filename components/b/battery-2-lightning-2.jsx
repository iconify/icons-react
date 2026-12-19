import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tkjmr3bog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tkjmr3bog"/>`,
		"fallback": "qingicon:battery-2-lightning-2",
	});
}

export default Component;
