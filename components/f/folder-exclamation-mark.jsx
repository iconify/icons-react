import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kq5m_3kmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kq5m_3kmc"/>`,
		"fallback": "qingicon:folder-exclamation-mark",
	});
}

export default Component;
