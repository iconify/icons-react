import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4hq-9b0c.css';
import '../../css/y/yx-xidzaz.css';
import '../../css/m/m6ci-bbii.css';
import '../../css/v/vg9otabsr.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/i/ionte-m7w.css';
import '../../css/i/idm5zfhrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s4hq-9b0c"/><path class="yx-xidzaz"/><path class="m6ci-bbii"/><path class="vg9otabsr"/><path class="eu5ux_b6h"/><path class="ionte-m7w"/><path class="idm5zfhrp"/></g>`,
		"fallback": "fmicon:empty-wallet-add",
	});
}

export default Component;
