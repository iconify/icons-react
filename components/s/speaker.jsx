import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i4zeojk8d.css';
import '../../css/w/wuwp2kb4e.css';
import '../../css/b/b730myb_d.css';
import '../../css/s/s97ms9h2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="i4zeojk8d"/><path class="wm-shine wuwp2kb4e"/><path class="b730myb_d wm-k"/><path class="s97ms9h2o wm-a"/></g>`,
		"fallback": "withicons-kawaii:speaker",
	});
}

export default Component;
