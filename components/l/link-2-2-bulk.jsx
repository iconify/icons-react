import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gftl0oc6a.css';
import '../../css/b/bgjfixb9a.css';
import '../../css/a/aodvjxrix.css';
import '../../css/j/j4wzo6bsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gftl0oc6a"/><path class="bgjfixb9a"/><path class="aodvjxrix"/><path class="j4wzo6bsw"/></g>`,
		"fallback": "fmicon:link-2-2-bulk",
	});
}

export default Component;
