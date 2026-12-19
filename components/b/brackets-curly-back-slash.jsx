import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h84vd0oza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h84vd0oza"/>`,
		"fallback": "qingicon:brackets-curly-back-slash",
	});
}

export default Component;
