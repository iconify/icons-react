import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma_gsjfsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma_gsjfsj"/>`,
		"fallback": "qingicon:phone-arrow-down-left",
	});
}

export default Component;
