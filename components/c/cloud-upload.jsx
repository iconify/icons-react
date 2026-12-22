import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jna_8hb6e.css';
import '../../css/a/au1p9oqyx.css';
import '../../css/a/acbfuvbcx.css';
import '../../css/i/iucvi9i9e.css';
import '../../css/l/l91gdu-8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jna_8hb6e"/><path class="au1p9oqyx"/><path class="acbfuvbcx"/><path class="iucvi9i9e"/><path class="l91gdu-8q"/></g>`,
		"fallback": "matita:cloud-upload",
	});
}

export default Component;
