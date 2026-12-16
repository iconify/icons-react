import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/f/fjoof8bbn.css';
import '../../css/f/fres27mma.css';
import '../../css/z/zvgdo0bsw.css';
import '../../css/g/gkr_n1b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG7oIkc70U" x1="9" x2="15" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG7oIkc70U)" class="fjoof8bbn"/><path class="fres27mma wm-a"/><path class="wm-s zvgdo0bsw"/><path class="gkr_n1b5s wm-shine"/></g>`,
		"fallback": "withicons-utsav:trash-x",
	});
}

export default Component;
