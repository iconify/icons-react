import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hj6-5m_wo.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hj6-5m_wo"/>`,
		"fallback": "pinhead:squash-ball",
	});
}

export default Component;
