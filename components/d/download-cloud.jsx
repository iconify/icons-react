import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mfx1ci0kg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mfx1ci0kg"/>`,
		"fallback": "meteor-icons:download-cloud",
	});
}

export default Component;
