import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c6e3-5bus.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/g/g8mz2db_z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c6e3-5bus"/><path class="f8yvg6fch"/><path class="g8mz2db_z"/>`,
		"fallback": "flag:lu-1x1",
	});
}

export default Component;
