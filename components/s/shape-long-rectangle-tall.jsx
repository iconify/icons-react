import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bkh_wobea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bkh_wobea"/>`,
		"fallback": "qingicon:shape-long-rectangle-tall",
	});
}

export default Component;
