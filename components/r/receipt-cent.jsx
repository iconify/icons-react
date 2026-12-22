import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jptouv97c.css';
import '../../css/w/w67v7dbvk.css';
import '../../css/z/zsc696x8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jptouv97c"/><path class="w67v7dbvk"/><path class="zsc696x8j"/></g>`,
		"fallback": "matita:receipt-cent",
	});
}

export default Component;
