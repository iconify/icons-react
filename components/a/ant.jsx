import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oa6vpjivc.css';
import '../../css/p/p8l4yj2fh.css';
import '../../css/a/apw6u5bjc.css';
import '../../css/b/b1xosfbtz.css';
import '../../css/i/i-l5gp2nv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oa6vpjivc wm-k"/><path class="p8l4yj2fh wm-k"/><path class="apw6u5bjc wm-k"/><path class="b1xosfbtz wm-a"/><path class="i-l5gp2nv wm-a"/>`,
		"fallback": "withicons-bauhaus:ant",
	});
}

export default Component;
