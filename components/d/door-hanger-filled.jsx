import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b0xdhs1st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b0xdhs1st"/>`,
		"fallback": "tabler:door-hanger-filled",
	});
}

export default Component;
