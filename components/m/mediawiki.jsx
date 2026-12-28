import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dr8fs_bec.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dr8fs_bec"/>`,
		"fallback": "material-icon-theme:mediawiki",
	});
}

export default Component;
