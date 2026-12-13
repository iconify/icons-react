import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b3_gb9avd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b3_gb9avd"/>`,
		"fallback": "meteor-icons:battery-charging",
	});
}

export default Component;
