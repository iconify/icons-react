import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ulkm2vb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ulkm2vb0o"/>`,
		"fallback": "qingicon:file-arrow-up-center-corner",
	});
}

export default Component;
