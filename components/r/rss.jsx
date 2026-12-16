import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vk9lisb1y.css';
import '../../css/b/bbj86qeqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vk9lisb1y"/><circle class="bbj86qeqv"/></g>`,
		"fallback": "meteor-icons:rss",
	});
}

export default Component;
