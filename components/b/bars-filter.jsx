import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iofca4hfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iofca4hfs"/>`,
		"fallback": "meteor-icons:bars-filter",
	});
}

export default Component;
