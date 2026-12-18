import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ao6ff-bwq.css';
import '../../css/i/i2vl4pb5z.css';
import '../../css/i/idfgftb5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ao6ff-bwq"/><path clip-rule="evenodd" class="i2vl4pb5z"/><path clip-rule="evenodd" class="idfgftb5x"/>`,
		"fallback": "pikaicons:refresh-duo-solid",
	});
}

export default Component;
