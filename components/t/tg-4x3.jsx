import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfdv46ima.css';
import '../../css/m/m4q53ybpg.css';
import '../../css/a/arnkbaclc.css';
import '../../css/e/e1k5kzb-m.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfdv46ima"/><path class="m4q53ybpg"/><path class="arnkbaclc"/><path class="e1k5kzb-m"/>`,
		"fallback": "flag:tg-4x3",
	});
}

export default Component;
