import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/d/d_hv-0ttw.css';
import '../../css/j/j3p3hrb7d.css';
import '../../css/h/h-umd_g3d.css';
import '../../css/i/ieoj_7b2h.css';
import '../../css/y/yyzon8b4c.css';
import '../../css/i/inbhcbbqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="d_hv-0ttw"/><path class="j3p3hrb7d"/><path class="h-umd_g3d"/><path class="ieoj_7b2h"/><path class="yyzon8b4c"/><path class="inbhcbbqm"/></g>`,
		"fallback": "biskit:washing-machine",
	});
}

export default Component;
