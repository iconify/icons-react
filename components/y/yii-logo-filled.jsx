import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tc69bf74q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tc69bf74q"/>`,
		"fallback": "kineticons:yii-logo-filled",
	});
}

export default Component;
