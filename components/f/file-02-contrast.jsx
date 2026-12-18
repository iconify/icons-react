import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vva5c0b_b.css';
import '../../css/v/v4n8fq-me.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vva5c0b_b"/><path class="v4n8fq-me"/>`,
		"fallback": "pikaicons:file-02-contrast",
	});
}

export default Component;
