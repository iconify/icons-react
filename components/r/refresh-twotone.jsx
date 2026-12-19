import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/av5dsvabs.css';
import '../../css/s/s3m0yfbte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="av5dsvabs"/><path class="s3m0yfbte"/></g>`,
		"fallback": "fmicon:refresh-twotone",
	});
}

export default Component;
