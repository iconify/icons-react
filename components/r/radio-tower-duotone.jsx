import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/aot6wgbrd.css';
import '../../css/m/mchkmr-mw.css';
import '../../css/b/btiit-xxw.css';
import '../../css/h/hzxosubte.css';
import '../../css/l/lgrs6c8as.css';
import '../../css/f/f_52vn_dw.css';
import '../../css/t/t0bwhibdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="aot6wgbrd"/><path class="mchkmr-mw"/><path class="btiit-xxw"/><path class="hzxosubte"/><path class="lgrs6c8as"/><path class="f_52vn_dw"/><path class="t0bwhibdc"/></g>`,
		"fallback": "kineticons:radio-tower-duotone",
	});
}

export default Component;
