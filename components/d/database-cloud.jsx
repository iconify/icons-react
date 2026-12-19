import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bqc-5qi1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bqc-5qi1x"/>`,
		"fallback": "qingicon:database-cloud",
	});
}

export default Component;
