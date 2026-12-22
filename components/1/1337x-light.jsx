import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ea_0_ubrf.css';
import '../../css/h/hd6apdbdg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ea_0_ubrf"/><path class="hd6apdbdg"/>`,
		"fallback": "selfhst:1337x-light",
	});
}

export default Component;
