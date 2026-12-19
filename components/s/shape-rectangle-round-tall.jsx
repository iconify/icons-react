import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ikaue46cc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ikaue46cc"/>`,
		"fallback": "qingicon:shape-rectangle-round-tall",
	});
}

export default Component;
