import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/ktua3nb1x.css';
import '../../css/m/md11rja3t.css';
import '../../css/x/xd2ijmb4k.css';
import '../../css/v/vkx_ucv4r.css';
import '../../css/i/i1g1qkwrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ktua3nb1x"/><path class="md11rja3t wm-shine"/><path class="wm-k xd2ijmb4k"/><path class="vkx_ucv4r wm-a"/><path class="i1g1qkwrt wm-deco"/></g>`,
		"fallback": "withicons-kawaii:list-video",
	});
}

export default Component;
