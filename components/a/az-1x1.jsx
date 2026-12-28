import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f327vk9xr.css';
import '../../css/o/owi3avbwz.css';
import '../../css/d/dxdv_bc-f.css';
import '../../css/z/zgwc_vmuw.css';
import '../../css/u/u-r6ptlxi.css';
import '../../css/b/bk586fbvv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f327vk9xr"/><path class="owi3avbwz"/><path class="dxdv_bc-f"/><circle class="zgwc_vmuw"/><circle class="u-r6ptlxi"/><path class="bk586fbvv"/>`,
		"fallback": "flag:az-1x1",
	});
}

export default Component;
