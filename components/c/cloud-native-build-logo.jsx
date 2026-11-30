import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqdzffb2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqdzffb2s"/>`,
		"fallback": "kineticons:cloud-native-build-logo",
	});
}

export default Component;
