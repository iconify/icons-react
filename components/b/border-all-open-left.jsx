import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s3b_v9ajr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s3b_v9ajr"/>`,
		"fallback": "tabler:border-all-open-left",
	});
}

export default Component;
