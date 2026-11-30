import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fpn4v_b1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fpn4v_b1x"/>`,
		"fallback": "kineticons:asciidoctor-logo",
	});
}

export default Component;
