import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/e/e4ze9brdi.css';
import '../../css/s/sgfw_s7za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p37xhb2ss"/><path class="e4ze9brdi"/><path class="sgfw_s7za"/></g>`,
		"fallback": "biskit:inbox-minus",
	});
}

export default Component;
