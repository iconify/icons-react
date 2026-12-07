import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-5-_2-qw.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z-5-_2-qw"/>`,
		"fallback": "pinhead:pixel-2",
	});
}

export default Component;
