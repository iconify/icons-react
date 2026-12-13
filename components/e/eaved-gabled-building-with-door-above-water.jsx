import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ik8h4bcpv.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ik8h4bcpv"/>`,
		"fallback": "pinhead:eaved-gabled-building-with-door-above-water",
	});
}

export default Component;
