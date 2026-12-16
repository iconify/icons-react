import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bym5knbka.css';
import '../../css/t/tnqg6vbmg.css';
import '../../css/r/rbe6jwb9i.css';
import '../../css/m/m12fkgbdp.css';
import '../../css/i/ibsw-jbkc.css';
import '../../css/g/gj7zjnb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bym5knbka wm-shadow"/><path class="tnqg6vbmg"/><path class="rbe6jwb9i"/><path class="m12fkgbdp"/><path class="ibsw-jbkc"/><path class="gj7zjnb_e wm-s"/></g>`,
		"fallback": "withicons-retro:ticket-check",
	});
}

export default Component;
