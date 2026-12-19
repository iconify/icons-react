import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qm_serkuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qm_serkuh"/>`,
		"fallback": "qingicon:bell-more",
	});
}

export default Component;
