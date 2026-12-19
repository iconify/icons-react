import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajk35yb7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajk35yb7p"/>`,
		"fallback": "qingicon:hand",
	});
}

export default Component;
