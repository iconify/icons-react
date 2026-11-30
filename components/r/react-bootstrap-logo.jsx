import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxqozhbnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxqozhbnq"/>`,
		"fallback": "kineticons:react-bootstrap-logo",
	});
}

export default Component;
