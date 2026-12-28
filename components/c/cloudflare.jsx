import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwsxe8b3f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwsxe8b3f"/>`,
		"fallback": "material-icon-theme:cloudflare",
	});
}

export default Component;
