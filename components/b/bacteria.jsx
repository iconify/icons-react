import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nyovu2z5j.css';
import '../../css/a/awxwe9glz.css';
import '../../css/y/yiluspbmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nyovu2z5j"/><path class="awxwe9glz"/><path class="yiluspbmq"/></g>`,
		"fallback": "kubai-line:bacteria",
	});
}

export default Component;
