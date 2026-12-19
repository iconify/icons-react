import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lbn328b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lbn328b6w"/>`,
		"fallback": "qingicon:selection-foreground",
	});
}

export default Component;
