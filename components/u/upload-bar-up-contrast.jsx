import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fmwuxxb3p.css';
import '../../css/c/cguj2tt7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fmwuxxb3p"/><path class="cguj2tt7j"/>`,
		"fallback": "pikaicons:upload-bar-up-contrast",
	});
}

export default Component;
