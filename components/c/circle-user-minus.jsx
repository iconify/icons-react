import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ic4m_0bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ic4m_0bbe"/>`,
		"fallback": "qingicon:circle-user-minus",
	});
}

export default Component;
