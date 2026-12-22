import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v2-wjsb1q.css';
import '../../css/s/s3uqflb0g.css';
import '../../css/q/qqzcgzbjt.css';
import '../../css/g/g9571pbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v2-wjsb1q"/><path class="s3uqflb0g"/><path class="qqzcgzbjt"/><path class="g9571pbxs"/></g>`,
		"fallback": "matita:user-pen",
	});
}

export default Component;
