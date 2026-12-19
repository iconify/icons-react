import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jlslx5-rc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jlslx5-rc"/>`,
		"fallback": "qingicon:lock-round-open",
	});
}

export default Component;
