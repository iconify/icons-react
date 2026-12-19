import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdfm81b3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdfm81b3z"/>`,
		"fallback": "qingicon:translate-ai",
	});
}

export default Component;
