import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a_t2hqb7c.css';
import '../../css/q/quwohtbxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a_t2hqb7c"/><path class="quwohtbxb"/>`,
		"fallback": "pikaicons:floppy-contrast",
	});
}

export default Component;
