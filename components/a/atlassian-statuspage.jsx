import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/es-mvugez.css';
import '../../css/c/c_rwv6oiv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="es-mvugez"/><path class="c_rwv6oiv"/>`,
		"fallback": "selfhst:atlassian-statuspage",
	});
}

export default Component;
