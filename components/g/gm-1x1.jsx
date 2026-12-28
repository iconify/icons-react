import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i4xydol5b.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/e/ey32259em.css';
import '../../css/s/sfjlghrcn.css';
import '../../css/u/u6_0tpbxv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i4xydol5b"/><path class="f8yvg6fch"/><path class="ey32259em"/><path class="sfjlghrcn"/><path class="u6_0tpbxv"/>`,
		"fallback": "flag:gm-1x1",
	});
}

export default Component;
