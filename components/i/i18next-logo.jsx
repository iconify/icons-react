import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yq_ie3i2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yq_ie3i2n"/>`,
		"fallback": "kineticons:i18next-logo",
	});
}

export default Component;
