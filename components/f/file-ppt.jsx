import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sr5r7g5bq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sr5r7g5bq"/>`,
		"fallback": "qingicon:file-ppt",
	});
}

export default Component;
