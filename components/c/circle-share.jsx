import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k2pfm_bbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k2pfm_bbv"/>`,
		"fallback": "qingicon:circle-share",
	});
}

export default Component;
