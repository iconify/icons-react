import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eyj8lb_tu.css';
import '../../css/t/tthpocfrn.css';
import '../../css/g/g2u6jhb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eyj8lb_tu"/><path class="tthpocfrn"/><path class="g2u6jhb3s"/>`,
		"fallback": "pikaicons:linkedin-contrast",
	});
}

export default Component;
