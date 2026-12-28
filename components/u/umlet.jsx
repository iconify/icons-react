import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uj9kqub1y.css';
import '../../css/r/r4sbomyry.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="uj9kqub1y"/><path class="r4sbomyry"/>`,
		"fallback": "material-icon-theme:umlet",
	});
}

export default Component;
