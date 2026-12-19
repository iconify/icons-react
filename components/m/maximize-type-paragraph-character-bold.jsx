import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uas-7gbrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uas-7gbrc"/>`,
		"fallback": "fmicon:maximize-type-paragraph-character-bold",
	});
}

export default Component;
