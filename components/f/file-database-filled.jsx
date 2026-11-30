import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f4k2q4b5u.css';
import '../../css/j/jgkhk5biz.css';
import '../../css/v/vbzrhubks.css';
import '../../css/m/m29lisb8p.css';
import '../../css/u/u53nhj3dn.css';
import '../../css/s/spsi1nb4p.css';
import '../../css/w/wd84nfm8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f4k2q4b5u"/><path class="jgkhk5biz"/><path class="vbzrhubks"/><path class="m29lisb8p"/><path class="u53nhj3dn"/><path class="spsi1nb4p"/><path class="wd84nfm8t"/></g>`,
		"fallback": "kineticons:file-database-filled",
	});
}

export default Component;
