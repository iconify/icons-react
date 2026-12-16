import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y3c9r13lv.css';
import '../../css/l/lljr25bte.css';
import '../../css/d/dn_ee-ouv.css';
import '../../css/f/fv0x5gb8l.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="y3c9r13lv"/><path class="lljr25bte wm-shine"/><path class="dn_ee-ouv wm-k"/><path class="fv0x5gb8l wm-a"/><path class="wm-deco xc_je6bwo"/></g>`,
		"fallback": "withicons-kawaii:heart-handshake",
	});
}

export default Component;
