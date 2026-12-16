import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a8bpyzb4f.css';
import '../../css/y/y-zguhbdu.css';
import '../../css/z/zdlw8sg8u.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a8bpyzb4f"/><path class="wm-k y-zguhbdu"/><path class="wm-a zdlw8sg8u"/><path class="wm-deco xc_je6bwo"/></g>`,
		"fallback": "withicons-kawaii:timer-reset",
	});
}

export default Component;
