import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nt20fqbwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nt20fqbwg"/>`,
		"fallback": "qingicon:video-album",
	});
}

export default Component;
