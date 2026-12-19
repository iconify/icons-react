import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ag6ueqbio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ag6ueqbio"/>`,
		"fallback": "qingicon:char-greater-than-or-equal",
	});
}

export default Component;
