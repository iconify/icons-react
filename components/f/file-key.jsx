import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sr0pd5b8q.css';
import '../../css/a/acrzvrb-n.css';
import '../../css/y/yiqds1-dx.css';
import '../../css/r/rzytp8bqy.css';
import '../../css/g/gmsawvb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="sr0pd5b8q"/><path class="acrzvrb-n"/><path class="yiqds1-dx"/><path class="rzytp8bqy"/><path class="gmsawvb2k"/></g>`,
		"fallback": "matita:file-key",
	});
}

export default Component;
