import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqzv37bpt.css';
import '../../css/u/uyjnhbb5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqzv37bpt"/><path class="uyjnhbb5a"/>`,
		"fallback": "pikaicons:ufo-contrast",
	});
}

export default Component;
