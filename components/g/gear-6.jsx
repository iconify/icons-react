import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tv5_74bne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tv5_74bne"/>`,
		"fallback": "qingicon:gear-6",
	});
}

export default Component;
