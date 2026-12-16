import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/o--d-nq8z.css';
import '../../css/x/xokpdqrgs.css';
import '../../css/h/hlfk8216j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="o--d-nq8z wm-shadow"/><path class="wm-shadow xokpdqrgs"/><path class="hlfk8216j"/></g>`,
		"fallback": "withicons-brutal:recycle",
	});
}

export default Component;
