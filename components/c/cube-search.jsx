import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/su-9xqn6e.css';
import '../../css/a/adm5quhcn.css';
import '../../css/h/h_hnep6eb.css';
import '../../css/p/py7pribrx.css';
import '../../css/t/t2i3gebcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="su-9xqn6e"/><path class="adm5quhcn"/><path class="h_hnep6eb"/><path class="py7pribrx"/><path class="t2i3gebcp"/></g>`,
		"fallback": "biskit:cube-search",
	});
}

export default Component;
