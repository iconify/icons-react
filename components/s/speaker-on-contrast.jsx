import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b038w0b2g.css';
import '../../css/j/j05sypg4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b038w0b2g"/><path class="j05sypg4g"/>`,
		"fallback": "pikaicons:speaker-on-contrast",
	});
}

export default Component;
