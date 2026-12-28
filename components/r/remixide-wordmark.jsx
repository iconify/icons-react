import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/po151wbqw.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="po151wbqw"/>`,
		"fallback": "devicon:remixide-wordmark",
	});
}

export default Component;
