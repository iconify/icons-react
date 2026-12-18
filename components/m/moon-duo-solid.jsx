import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zuuqocc3a.css';
import '../../css/o/ok4x96brb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zuuqocc3a"/><path clip-rule="evenodd" class="ok4x96brb"/>`,
		"fallback": "pikaicons:moon-duo-solid",
	});
}

export default Component;
