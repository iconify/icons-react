import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bp2iptbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bp2iptbix"/>`,
		"fallback": "kineticons:git-extensions-logo-filled",
	});
}

export default Component;
