import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uif3ozb8p.css';
import '../../css/t/t18ho3i3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uif3ozb8p"/><path class="t18ho3i3p"/>`,
		"fallback": "pikaicons:pencil-edit-swoosh-contrast",
	});
}

export default Component;
