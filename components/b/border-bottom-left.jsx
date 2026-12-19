import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pwya_fh6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pwya_fh6t"/>`,
		"fallback": "qingicon:border-bottom-left",
	});
}

export default Component;
