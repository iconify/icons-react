import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/od5nttt2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="od5nttt2d"/>`,
		"fallback": "qingicon:circle-hash-simple",
	});
}

export default Component;
