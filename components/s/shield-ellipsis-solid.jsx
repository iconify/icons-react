import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu4ybhb5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu4ybhb5p"/>`,
		"fallback": "withicons:shield-ellipsis-solid",
	});
}

export default Component;
