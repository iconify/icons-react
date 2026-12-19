import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tfp1m_unf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tfp1m_unf"/>`,
		"fallback": "fmicon:arrow-square-left-bold",
	});
}

export default Component;
