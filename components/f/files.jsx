import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f1djq1bqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f1djq1bqk"/>`,
		"fallback": "qingicon:files",
	});
}

export default Component;
