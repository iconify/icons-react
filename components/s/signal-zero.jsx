import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g9mp-8blo.css';
import '../../css/s/s86otnp9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g9mp-8blo wm-shadow"/><path class="s86otnp9a wm-k"/>`,
		"fallback": "withicons-pastel:signal-zero",
	});
}

export default Component;
