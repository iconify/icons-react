import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9q5qhr4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9q5qhr4x"/>`,
		"fallback": "qingicon:file-jsx",
	});
}

export default Component;
