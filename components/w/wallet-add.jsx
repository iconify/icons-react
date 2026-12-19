import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y90dznhox.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/i/ionte-m7w.css';
import '../../css/i/idm5zfhrp.css';
import '../../css/d/d5woasbxd.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y90dznhox"/><path class="q6pb-z32j"/><path class="ionte-m7w"/><path class="idm5zfhrp"/><path class="d5woasbxd"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet-add",
	});
}

export default Component;
