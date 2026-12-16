import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osghigqwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="osghigqwn"/>`,
		"fallback": "meteor-icons:file-code",
	});
}

export default Component;
