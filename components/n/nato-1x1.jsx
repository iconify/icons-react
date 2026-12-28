import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fs_wa9tld.css';
import '../../css/l/lun81e-uv.css';
import '../../css/f/fxzz04bfq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fs_wa9tld"/><path class="lun81e-uv"/><path class="fxzz04bfq"/>`,
		"fallback": "flag:nato-1x1",
	});
}

export default Component;
