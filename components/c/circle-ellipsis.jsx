import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/a/adizurcir.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/c/coigh13nh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="adizurcir"/><path class="od2rfnbhy"/><path class="coigh13nh"/></g>`,
		"fallback": "kubai-line:circle-ellipsis",
	});
}

export default Component;
