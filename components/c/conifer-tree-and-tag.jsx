import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/res5u2brc.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="res5u2brc"/>`,
		"fallback": "pinhead:conifer-tree-and-tag",
	});
}

export default Component;
