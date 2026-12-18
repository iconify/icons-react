import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gav5qgbxp.css';
import '../../css/e/eel6g964r.css';
import '../../css/d/dr956dp5p.css';
import '../../css/y/yt55k0b2a.css';
import '../../css/t/t9ohhkh_x.css';
import '../../css/i/iedpcac2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gav5qgbxp"/><path class="eel6g964r"/><path class="dr956dp5p"/><path class="yt55k0b2a"/><path class="t9ohhkh_x"/><path class="iedpcac2m"/></g>`,
		"fallback": "biskit:app-grid",
	});
}

export default Component;
