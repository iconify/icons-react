import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bge_dbbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bge_dbbgy"/>`,
		"fallback": "qingicon:file-md",
	});
}

export default Component;
