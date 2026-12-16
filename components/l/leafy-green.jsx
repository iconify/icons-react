import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j5clvmqqx.css';
import '../../css/n/nuu19qx2k.css';
import '../../css/z/zbznzqb5s.css';
import '../../css/y/y9qf4mbfz.css';
import '../../css/o/otj5dxbyv.css';
import '../../css/g/gww6ribae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j5clvmqqx wm-k"/><path class="nuu19qx2k wm-k"/><path class="wm-k zbznzqb5s"/><path class="wm-k y9qf4mbfz"/><path class="otj5dxbyv wm-shine"/><path class="gww6ribae wm-a"/></g>`,
		"fallback": "withicons-anime:leafy-green",
	});
}

export default Component;
