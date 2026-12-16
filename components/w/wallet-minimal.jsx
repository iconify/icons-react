import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d0ui_zbvg.css';
import '../../css/h/h-zza8awz.css';
import '../../css/p/plsectwwl.css';
import '../../css/h/h6cgjpjid.css';
import '../../css/b/bczrz7t7i.css';
import '../../css/b/bgv33eb8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="d0ui_zbvg wm-shadow"/><path class="h-zza8awz"/><path class="plsectwwl"/><path class="h6cgjpjid"/><path class="bczrz7t7i"/><path class="bgv33eb8p"/></g>`,
		"fallback": "withicons-retro:wallet-minimal",
	});
}

export default Component;
