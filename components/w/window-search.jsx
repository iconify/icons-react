import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dwl3m_bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dwl3m_bju"/>`,
		"fallback": "qingicon:window-search",
	});
}

export default Component;
