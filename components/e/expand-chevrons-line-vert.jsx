import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bpow5spjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bpow5spjk"/>`,
		"fallback": "qingicon:expand-chevrons-line-vert",
	});
}

export default Component;
