import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xfcnssbvw.css';
import '../../css/h/h3qjryb3l.css';
import '../../css/a/awhb9rt0b.css';
import '../../css/x/x_-wjcp9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xfcnssbvw"/><path class="h3qjryb3l"/><path class="awhb9rt0b"/><path class="x_-wjcp9w"/></g>`,
		"fallback": "matita:cloud-snow",
	});
}

export default Component;
